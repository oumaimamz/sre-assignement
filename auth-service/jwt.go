package main

import (
    "crypto/rsa"
    "io/ioutil"
    "time"
    "github.com/golang-jwt/jwt/v5"
)

var privateKey *rsa.PrivateKey

func init() {
    keyData, err := ioutil.ReadFile("keys/private.key")
    if err != nil {
        panic(err)
    }
    privateKey, err = jwt.ParseRSAPrivateKeyFromPEM(keyData)
    if err != nil {
        panic(err)
    }
}

func GenerateJWT(username string) (string, error) {
    claims := jwt.MapClaims{
        "sub": username,
        "exp": time.Now().Add(time.Hour * 1).Unix(),
        "iat": time.Now().Unix(),
        "iss": "auth-service",
    }

    token := jwt.NewWithClaims(jwt.SigningMethodRS256, claims)
    return token.SignedString(privateKey)
}
