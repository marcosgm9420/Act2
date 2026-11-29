#!/bin/sh
# Despliega la carpeta www en un bucket S3 de LocalStack con hosting web estático.
export MSYS_NO_PATHCONV=1
docker compose exec -T localstack awslocal s3 mb s3://logitrack
docker compose exec -T localstack awslocal s3 website s3://logitrack --index-document index.html --error-document index.html
docker compose exec -T localstack awslocal s3 sync /www s3://logitrack --delete
echo "App disponible en http://logitrack.s3-website.localhost.localstack.cloud:4566"
