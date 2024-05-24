from flask_wtf import FlaskForm
from wtforms import fields
from wtforms.validators import DataRequired


class ValidateXmlForm(FlaskForm):
    xmlFile = fields.TextAreaField(
        "XML file",
        validators=[DataRequired()],
        description="The XML file content you want to validate"
    )
    xmlSchema = fields.TextAreaField(
        "XML schema",
        validators=[],
        description="The XML schema specification",
    )
    schematronSpec = fields.TextAreaField(
        "Schematron specification",
        validators=[],
        description="The schematron specification",
    )


class ValidateJsonForm(FlaskForm):
    jsonSchema = fields.TextAreaField(
        "JSON Schema",
        validators=[DataRequired()],
        description="The JSON Schema specification",
    )
    jsonFile = fields.TextAreaField(
        "JSON file",
        validators=[DataRequired()],
        description="The JSON file content you want to validate",
    )


class ValidateCsvForm(FlaskForm):
    csvSchema = fields.TextAreaField(
        "CSV schema",
        validators=[DataRequired()],
        description="The CSV schema specification",
    )
    csvFile = fields.TextAreaField(
        "CSV file",
        validators=[DataRequired()],
        description="The CSV file content you want to validate",
    )


class ValidateRdfForm(FlaskForm):
    shaclSpec = fields.TextAreaField(
        "SHACL specification",
        validators=[DataRequired()],
        description="The SHACL specification",
    )
    rdfFile = fields.TextAreaField(
        "RDF file",
        validators=[DataRequired()],
        description="The RDF file content you want to validate (multiple syntaxes supported)",
    )
