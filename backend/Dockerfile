# ---------- Build stage ----------
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /workspace

# Cache dependencies first (better layer caching on rebuilds)
COPY pom.xml .
RUN mvn -q -DskipTests dependency:go-offline

# Now copy sources and build the fat jar
COPY src ./src
RUN mvn -q -DskipTests package

# ---------- Runtime stage ----------
FROM eclipse-temurin:17-jre
WORKDIR /app

# Non-root user for safety
RUN useradd --system --home /app --shell /usr/sbin/nologin appuser \
 && chown -R appuser:appuser /app
USER appuser

COPY --from=build /workspace/target/coffee-brew-log.jar app.jar

# Render, Fly.io, etc. inject $PORT at runtime. Default to 8080 locally.
ENV PORT=8080 \
    JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75.0"

EXPOSE 8080

# Simple healthcheck the platform can reuse.
HEALTHCHECK --interval=30s --timeout=5s --start-period=45s --retries=3 \
  CMD wget -qO- "http://127.0.0.1:${PORT}/api/brews" > /dev/null || exit 1

ENTRYPOINT ["sh","-c","java $JAVA_OPTS -Dserver.port=${PORT} -jar app.jar"]
