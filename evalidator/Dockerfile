FROM openjdk:alpine

### Get Python, PIP
RUN apk update \
 && apk upgrade \
 && apk add --no-cache python3-dev \
 && apk add python3 libxslt-dev

RUN mkdir -p /app/src
WORKDIR /app/src

### Install python dependencies
COPY setup.py /app/src/
RUN pip3 install --upgrade --no-cache-dir .

### Copy application code
COPY ./lib/csv-validator-cmd-1.2-RC3/ /app/lib/csv-validator/
COPY ./src/ /app/src/

EXPOSE 5000

# 'validator' refers to validator module/folder
ENV FLASK_APP=validator
ENV FLASK_ENV=development

CMD ["flask", "run", "--host=0.0.0.0"]
