function shiftMessage(message, shift) {
  return message.replace(/[A-Za-z]/g, (letter) => {
    const code = letter.charCodeAt(0);
    const alphabetStart = code <= 90 ? 65 : 97;
    const position = code - alphabetStart;
    const shiftedPosition = ((position + shift) % 26 + 26) % 26;

    return String.fromCharCode(alphabetStart + shiftedPosition);
  });
}

function encrypt(message, shift) {
  return shiftMessage(message, shift);
}

function decrypt(message, shift) {
  return shiftMessage(message, -shift);
}
