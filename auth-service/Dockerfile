FROM golang:1.22-alpine AS build
WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -o /out/auth .

FROM gcr.io/distroless/base-debian12
COPY --from=build /out/auth /auth
COPY --from=build /src/keys /keys
EXPOSE 8080
USER 65532:65532
ENTRYPOINT ["/auth"]