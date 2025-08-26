package main

import (
    "encoding/json"
    "net/http"
    "time"
)

type Credentials struct {
    Username string `json:"username"`
    Password string `json:"password"`
}

func LoginHandler(w http.ResponseWriter, r *http.Request) {
    var creds Credentials
    err := json.NewDecoder(r.Body).Decode(&creds)
    if err != nil {
        http.Error(w, "Invalid request", http.StatusBadRequest)
        return
    }

    // TODO: Replace with DB check
    if creds.Username != "admin" || creds.Password != "password" {
        http.Error(w, "Unauthorized", http.StatusUnauthorized)
        return
    }

    // Create JWT
    tokenString, err := GenerateJWT(creds.Username)
    if err != nil {
        http.Error(w, "Failed to generate token", http.StatusInternalServerError)
        return
    }

    json.NewEncoder(w).Encode(map[string]string{"token": tokenString})
}
