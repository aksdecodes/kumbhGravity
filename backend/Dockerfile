# Build stage
FROM maven:3.9.9-eclipse-temurin-21-alpine AS build
WORKDIR /app
COPY pom.xml .
RUN mvn -B dependency:go-offline
COPY src ./src
RUN mvn -B clean package -DskipTests

# Runtime stage (tuned for 512 MB free-tier containers like Render)
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
RUN addgroup -S kumbh && adduser -S kumbh -G kumbh
COPY --from=build /app/target/*.jar app.jar
USER kumbh

ENV SPRING_PROFILES_ACTIVE=prod
ENV JAVA_TOOL_OPTIONS="-XX:MaxRAMPercentage=65.0 -XX:+UseSerialGC"
EXPOSE 8080

ENTRYPOINT ["java", "-jar", "/app/app.jar"]
