import json
import logging
import subprocess
from json.decoder import JSONDecodeError
from os import getenv
from os.path import abspath
from tempfile import NamedTemporaryFile
from xml.dom import minidom

import requests
from pyshacl import validate as validate_shacl

logger = logging.getLogger("evalidator")

VALIDATOR_LOCATION = "../lib/csv-validator/bin/validate"
VALIDATOR_PATH = abspath(VALIDATOR_LOCATION)


def validate_xml_with_schematron(xml, schematron):
    """Validate that the xml file complies to the schematron ruleset"""

    dom = minidom.Document()
    validation_request = dom.createElement('ValidationRequest')

    # Add xml document
    dom.appendChild(validation_request)
    xml_document = dom.createElement('XMLDocument')
    xml_document.appendChild(dom.createCDATASection(xml))
    validation_request.appendChild(xml_document)

    # Add schematron rule set
    ruleset = dom.createElement('SchematronRuleSet')
    ruleset.appendChild(dom.createCDATASection(schematron))
    rulesets = dom.createElement('SchematronRuleSets')
    rulesets.appendChild(ruleset)
    validation_request.appendChild(rulesets)

    response = requests.post(
        url=getenv('APP_XML_VALIDATOR_ENDPOINT'),
        data=dom.toxml(),
        headers={
            'content-type': 'application/xml'
        }
    )

    if response.status_code == 200:
        validation_response = minidom.parseString(response.text)
        return True, validation_response.toprettyxml(indent="    ")
    else:
        return False, response.text


def validate_json_with_schema(json_instance: str, json_schema: str):
    """Validate that the json file complies to the schema"""

    rules = {}
    rules = str(json.loads(json.dumps(rules, indent=2)))

    body = {
        "file": str(json.dumps(json_instance, separators=(',', ':'))).replace("\"", ""),
        "schemas": [str(json.dumps(json_schema, separators=(',', ':'))).replace("\"", "")],
        "rules": [str(json.loads(rules))],
    }

    logger.debug(json.dumps(body, indent = 2))
    
    response = requests.post(
        url = getenv('APP_JSON_VALIDATOR_ENDPOINT'),
        json = body,
        headers = {
            'content-type': 'application/json'
        }
    )

    if response.status_code  == 200:
        return True, response.json()
    else:
        return False, response.json()


def validate_csv_with_schema(csv: str, csv_schema: str):
    """Validate that the csv file complies to the schema"""

    with NamedTemporaryFile(mode="w") as csv_file, NamedTemporaryFile(mode="w") as schema_file:
        csv_file.write(csv)
        csv_file.flush()

        schema_file.write(csv_schema)
        schema_file.flush()

        process = subprocess.run(
            [
                VALIDATOR_PATH,
                csv_file.name,
                schema_file.name
            ],
            check=False,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            universal_newlines=True,  # Use str-based stdout+stdin
        )

    result = process.stdout
    # TODO: what to do with stderr

    # TODO: detect when csv complies to schema or not. Now we just return True

    return True, result


def validate_rdf_with_shacl(shacl_spec, rdf_data, ontology_data=None):
    """Validate rdf graph against set of conditions (SHACL)"""

    with NamedTemporaryFile(
        mode="w", suffix=".ttl"
    ) as rdf_file, NamedTemporaryFile(
        mode="w", suffix=".ttl"
    ) as shacl_file, NamedTemporaryFile(
        mode="w", suffix=".ttl"
    ) as ontology_file:

        rdf_file.write(rdf_data)
        rdf_file.flush()

        shacl_file.write(shacl_spec)
        shacl_file.flush()

        if ontology_data:
            ontology_file.write(ontology_data)
            ontology_file.flush()
            ontology_path = ontology_file.name
        else:
            ontology_path = None

        result = validate_shacl(
            rdf_file.name, shacl_graph=shacl_file.name, ont_graph=ontology_path
        )

    # TODO detect when doc complies to schema or not. Now we just return True

    return True, result
