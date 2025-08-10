NPM Installations:
npm i graphql graphql-tools apollo-server-express @nestjs/graphql
npm i typeorm @nestjs/typeorm mongodb @types/mongodb
npm i @nestjs/apollo @apollo/server
npm i uuid

npm i class-validator class-transformer
            -> main.ts : app.useGlobalPipes();



To start the application:
1. start MongoDB Connect to Server
brew services start mongodb-community@8.0

2. connect to DB via Robot 3T from URI: 'mongodb://localhost/school'

3. npm run start:dev

----

Stop DB
disconnect DB from Robo 3T
brew services stop mongodb-community@8.0