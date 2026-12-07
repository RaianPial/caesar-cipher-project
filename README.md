# Caesar Cipher Project

A simple web app that encrypts and decrypts messages using the Caesar cipher, a type of monoalphabetic substitution cipher.

[Open the live Caesar Cipher demo](https://raianpial.github.io/caesar-cipher-project/)

## How it works

Encryption shifts each letter forward by the chosen key. Decryption shifts each letter backward by the same key. Letters wrap around the alphabet, so `Z` becomes `C` with a shift of `3`. Capitalization, spaces, numbers, and punctuation stay the same.

## How to run it

1. On GitHub, click **Code → Download ZIP**.
2. Unzip the download and open `index.html` in your browser.

## Demo

1. Enter `Meet me at 5 PM!` and set the shift key to `3`.
2. Click **Encrypt**. The result should be `Phhw ph dw 5 SP!`.
3. Paste the result into the message box and click **Decrypt** with the same key. The result should be `Meet me at 5 PM!`.
