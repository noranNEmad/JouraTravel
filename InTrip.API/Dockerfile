# Build stage for .NET Web API (Pinned Ubuntu Noble + layer cache)
FROM mcr.microsoft.com/dotnet/sdk:10.0-noble AS build
WORKDIR /src

COPY ["InTrip.API.csproj", "./"]
RUN dotnet restore "InTrip.API.csproj"

COPY . .
RUN dotnet publish "InTrip.API.csproj" -c Release -o /app/publish --no-restore /p:UseAppHost=false \
    && mkdir -p /app/data

# Runtime stage (Chiseled distroless + non-root, no shell or package manager)
FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled AS final
WORKDIR /app
EXPOSE 8080

# Keep app binaries read-only (root-owned); grant write access only to /app/data for SQLite
COPY --from=build /app/publish .
COPY --from=build --chown=$APP_UID:$APP_UID /app/data /app/data

ENV ASPNETCORE_URLS=http://+:8080
ENV DatabaseProvider=Sqlite
ENV ConnectionStrings__SqliteConnection="Data Source=/app/data/intrip.db"

USER $APP_UID

ENTRYPOINT ["dotnet", "InTrip.API.dll"]
