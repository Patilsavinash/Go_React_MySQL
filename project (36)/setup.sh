#!/bin/bash

npm install

cd backend
go mod download
cd ..

cd frontend
npm install
cd ..