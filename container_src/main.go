package main

import (
	"fmt"
	"os"
)

func main() {
	random := os.Getenv("RANDOM")
	fmt.Printf("inside container RANDOM: %s\n", string(random))
}
