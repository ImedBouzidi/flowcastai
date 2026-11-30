# Build context: ./backend
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /src
COPY . .
RUN mvn -q -B -DskipTests -pl business-service -am package
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /src/business-service/target/business-service-*.jar app.jar
EXPOSE 8081
USER 1000
ENTRYPOINT ["java","-jar","/app/app.jar"]
