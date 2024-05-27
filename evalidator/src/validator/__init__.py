import logging
from os import getenv
from shutil import which

import requests
from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request
from flask_wtf.csrf import CSRFProtect
from json import loads, dumps

from .forms import ValidateCsvForm, ValidateRdfForm, ValidateXmlForm, ValidateJsonForm
from .util import extract_data
from .validation import (validate_csv_with_schema, validate_rdf_with_shacl,
                         validate_xml_with_schematron, validate_json_with_schema)

logging.basicConfig()
logging.getLogger("evalidator").setLevel(logging.DEBUG)

load_dotenv()

# Check if java is available
if which("java") is None:
    raise RuntimeError("Could not find `java` on PATH")

app = Flask(__name__)
app.logger.setLevel(logging.DEBUG)
app.secret_key = getenv('APP_SECRET_KEY')
csrf = CSRFProtect(app)


@app.route("/", methods=["GET"])
def home():
    return render_template("home.html")


@app.route("/xsd", methods=["GET", "POST"])
def validate_xml():
    return render_template("validate_xsd.html")


@app.route("/schematron", methods=["GET", "POST"])
def validate_schematron():
    form = ValidateXmlForm()

    if form.validate_on_submit():
        data = dict(**form.data)

        try:
            valid, result = validate_xml_with_schematron(data["xmlFile"], data["schematronSpec"])
        except Exception as e:
            app.logger.debug(f"Error: {e}")
            return render_template("validate_schematron.html", form=form, errors=str(e))

        return render_template("validate_schematron.html", form=form, valid=valid, result=result)

    return render_template("validate_schematron.html", form=form)


@app.route("/json", methods=["GET", "POST"])
def validate_json():
    form = ValidateJsonForm()

    if form.validate_on_submit():
        data = dict(**form.data)
        
        try:
            valid, result = validate_json_with_schema(data["jsonFile"], data["jsonSchema"])
        except Exception as e:
            app.logger.debug(f"Error: {e}")
            return render_template("validate_json.html", form=form, errors=str(e))

        return render_template("validate_json.html", form=form, valid=valid, result=result)

    return render_template("validate_json.html", form=form)


@app.route("/csv", methods=["GET", "POST"])
def validate_csv():
    form = ValidateCsvForm()

    if form.validate_on_submit():
        data = dict(**form.data)

        try:
            valid, result = validate_csv_with_schema(data["csvFile"], data["csvSchema"])
        except Exception as e:
            app.logger.debug(f"Error: {e}")
            return render_template("validate_csv.html", form=form, errors=str(e))

        return render_template("validate_csv.html", form=form, valid=valid, result=result)

    return render_template("validate_csv.html", form=form)


@app.route("/rdf", methods=["GET", "POST"])
def validate_rdf():
    form = ValidateRdfForm()

    if form.validate_on_submit():
        data = dict(**form.data)

        try:
            valid, result = validate_rdf_with_shacl(data["shaclSpec"], data["rdfFile"])
        except Exception as e:
            app.logger.debug(f"Error: {e}")
            return render_template("validate_rdf.html", form=form, errors=str(e))

        return render_template("validate_rdf.html", form=form, valid=valid, result=result)

    return render_template("validate_rdf.html", form=form)


@app.route("/api/xml/validate", methods=["POST"])
@csrf.exempt
def api_validate_xml():
    resp = requests.post(
        url=getenv('APP_XML_VALIDATOR_ENDPOINT'),
        data=request.get_data(),
        headers={
            'content-type': 'application/xml'
        },
        stream=True
    )

    return resp.raw.read(), resp.status_code, resp.headers.items()


@app.route("/api/csv/validate", methods=["POST"])
@csrf.exempt
def api_validate_csv():
    app.logger.debug("Validating csv")

    # Process request body
    if request.is_json:
        data = extract_data(request.get_json())
    else:
        data = extract_data(request.form)

    # Validate csv
    try:
        valid, result = validate_csv_with_schema(data["csvFile"], data["csvSchema"])
    except Exception as e:
        app.logger.debug(f"Error: {e}")
        return jsonify(stage="validation", errors=str(e)), 500

    # Return response
    return jsonify(
        stage="validation",
        valid=valid,
        result=result
    ), 200


@app.route("/api/json/validate", methods=["POST"])
@csrf.exempt
def api_validate_json():
    app.logger.debug("Validating json")

    # Process request body
    data = request.get_json()
    if "jsonFile" not in data or "jsonSchema" not in data:
        return "Bad request, missing parameters", 400

    # Validate csv
    try:
        valid, result = validate_json_with_schema(data["jsonFile"], data["jsonSchema"])
    except Exception as e:
        app.logger.debug(f"Error: {e}")
        return jsonify(stage="validation", errors=str(e)), 500

    # Return response
    return jsonify(
        stage="validation",
        valid=valid,
        result=result
    ), 200
