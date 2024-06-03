# TNO - JSON

A [JSON schema](https://json-schema.org/) validator backend.

## Starting the application

### How to start the backend using Docker
You can use Docker to start up the backend. To do so please follow the following steps:
1. Make sure that you have Docker installed and the Docker engine is running
2. Open a terminal
3. Navigate to the root folder containing the project
4. Type the following command: `docker compose up`
5. Docker should now be starting up the backend

### How to start the backend using Nodemon
Using Nodemon you can make changes to the code and Nodemon will restart the backend so you can test your changes immediately
1. Open a terminal
2. Navigate to the root folder containing the project
3. Run the following command: `npm install`
4. Run the following command: `npm run dev`
5. The backend will now start using Nodemon

### How to start the backend using npm
1. Open a terminal
2. Navigate to the root folder
3. Run the following command: `npm install`
4. Run the following command: `npm run start`
5. The backend will now start using Nodemon

### How to start the eValidator frontend
**Note for Windows and macOS Users:**

If you are using Docker Desktop, please ensure the "**Enable host networking**" feature is enabled before starting the eValidator. To enable this feature, Open the Docker desktop app, go to **Settings**, navigate to the "**Features in development**" tab and select "**Enable host networking**". This is availabe as a beta feature on Docker Desktop version **4.29** and later.
1. Open a terminal
2. Navigate to the root folder
3. Now navigate to the `evalidator` folder
4. Run the following command: `docker compose up`
5. The eValidator frontend should now be starting up, this can take a few minutes
6. If you haven't changed anything, the eValidator frontend should be running on `http://localhost:5000/`

## Details

### API
The JSON schema validator API contains one endpoint, `/validate`. You can send a POST request to this endpoint with the following body:
```ts
{
    file: stringifiedJsonObject,
    schemas: stringifiedJsonObject[],
    rules: stringifiedJsonObject[]
}
```
Here, `stringifiedJsonObject` is an stringified object according to the [JSON standards](https://www.json.org/json-en.html).

* `file` is the object that you want to validate against the passed JSON schemas.
* `schemas` is an array of JSON schemas, which will be used to validate the `file` object. Note that when passing multiple schemas, only the first schema is used to actually validate the `file` object. This makes room for [schemas to reference other schemas](https://json-schema.org/understanding-json-schema/structuring). If you want to validate multiple, independ (sets of) schemas you have to send a request for each, independent (set of) schemas.
* `rules` does nothing for this version. This is included to easily extend the backend with a rule validator, similar to [Schematron](https://schematron.com/).

### Security
In order to not allow third parties to inject anything malicious, all passed objects are not allowed to have the key `__proto__` ([source](https://stackoverflow.com/questions/63926663/how-should-untrusted-json-be-sanitized-before-using-json-parse)).

### Ajv and Packages
The backend uses [Ajv](https://ajv.js.org) for validating JSON schemas against an JSON object. To improve the validation process and results, it has included the following packages:
* [Ajv-errors](https://ajv.js.org/packages/ajv-errors.html)
* [Ajv-formats](https://ajv.js.org/packages/ajv-formats.html)

### Testing the backend
If you decide to make changes to the backend or just want to test the backend out without integrating it with your application, there are multiple ways to do this.

* Using the OpenAPI spec: Within the project we have included an OpenAPI spec file, which you can use to manually send requests to the backend and view the respons. You can use it for example in [Visual Studio Code](https://code.visualstudio.com/) with the following steps:
    1. Make sure you have the extensions [OpenAPI (swagger) Editor](https://github.com/42Crunch/vscode-openapi) and [OpenAPI Preview](https://github.com/zoellner/openapi-preview) installed.
    2. Open the `openapi303.yaml` file in the root folder of the project in Visual Studio Code
    3. Press the following combination on your keyboard: `alt + shift + p`
    4. A subwindow with the API endpoint will open. 
    5. Open the dropdown menu [POST /validate Validate JSON file].
    6. Press the [Try it out] button
    7. Modify the request body to your liking
    8. When you're done, press the blue [execute] button
    9. Now it will send the request to the backend and will show the response
(Note: When you send a request with a syntax error in the outer body, the window will tell you that it was unable to fetch the response. This is not shown correctly, actually a 400 response is send back with the syntax error).
* Using a browser: Once you've started your backend instance, you can open a browser and browse to the address on which the backend is running. If you haven't modified anything, the address is `http://localhost:3000/`. Now to send a request, follow the following steps:
    1. Open the browsers debug window.
    2. Open the network tab.
    3. Create a new request.
    4. Create the request. Make sure you POST to the `/validate` endpoint. If you haven't made any changes to the address, the right address is `http://localhost:3000/validate`. An valid request should have:
        * POST 
        * `content-type`: `application/json` or `application/x-www-form-urlencoded`
        * Body should contain `file`, `schemas` and `rules`
    5. When you're done, click on the [send] button
    6. It should show the response of the backend
* Using the eValidator frontend: To use the eValidator frontend, you have to start both the backend and the eValidator frontend. If you need more information on how to start them, click [here](#starting-the-application). When you have them both running, you can use the JSON schema page to send requests to the backend.

## Contributors
### Rik Huls
### Robert Selaru
### Hugo Hoezen
### Sheung Yin Jonathan Yeung

Special mention: TA Kelian Schekkerman

## License
MIT License

Copyright (c) 2024 TNO-JSON

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.