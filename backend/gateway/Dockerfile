# Build context: ./backend
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /src
COPY . .
RUN mvn -q -B -DskipTests -pl gateway -am package
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /src/gateway/target/gateway-*.jar app.jar
EXPOSE 8080
USER 1000
ENTRYPOINT ["java","-jar","/app/app.jar"]
