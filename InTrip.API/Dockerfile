# Build stage for .NET Web API (Alpine + layer cache)
FROM mcr.microsoft.com/dotnet/sdk:10.0-alpine AS build
WORKDIR /src

COPY ["InTrip.API.csproj", "./"]
RUN dotnet restore "InTrip.API.csproj"

COPY . .
RUN dotnet publish "InTrip.API.csproj" -c Release -o /app/publish --no-restore /p:UseAppHost=false

# Runtime stage (Alpine + non-root)
FROM mcr.microsoft.com/dotnet/aspnet:10.0-alpine AS final
WORKDIR /app
EXPOSE 8080

RUN chown -R $APP_UID:$APP_UID /app
COPY --from=build --chown=$APP_UID:$APP_UID /app/publish .

ENV ASPNETCORE_URLS=http://+:8080
ENV DatabaseProvider=Sqlite

USER $APP_UID

ENTRYPOINT ["dotnet", "InTrip.API.dll"]
