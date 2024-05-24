We use [Semantic Versioning (https://semver.org/)](https://semver.org/)

Given a version number MAJOR.MINOR.PATCH, increment the:

1. MAJOR version when you make incompatible API changes,
2. MINOR version when you add functionality in a backwards compatible manner, and
3. PATCH version when you make backwards compatible bug fixes.

Additional labels for pre-release and build metadata are available as extensions to the MAJOR.MINOR.PATCH format. In our case this is e.g. `-rc.1`, `-rc.2`.

NOTE! Adapt version number on [home page](./src/validator/templates/home.html) accordingly

## Unreleased changes
* [Issue STH 409](https://ci.tno.nl/gitlab/T4SMM/T4SMM/issues/409) Update of our CICD and source control setup. We now use main branch with release tags for (automatic) deployment.
* [Issue STH 369](https://ci.tno.nl/gitlab/T4SMM/T4SMM/-/issues/369) Adds JSON Schema Validation to API and UI.
## v0.9.0 (23 feb 2021)
Initial release, including validators for:
* XML schematron, calling the REST API of [eValiJava service](https://ci.tno.nl/gitlab/T4SMM/eValiJava)
* CSV schema
* RDF SHACL
* Placeholder for XML schema
* Placeholder for JSON schema