# Build stage for .NET Web API
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src

COPY ["InTrip.API.csproj", "./"]
RUN dotnet restore "InTrip.API.csproj"

COPY . .
RUN dotnet publish "InTrip.API.csproj" -c Release -o /app/publish /p:UseAppHost=false

# Runtime stage
FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
EXPOSE 8080

COPY --from=build /app/publish .

ENV ASPNETCORE_URLS=http://+:8080
ENV DatabaseProvider=PostgreSQL

ENTRYPOINT ["dotnet", "InTrip.API.dll"]
