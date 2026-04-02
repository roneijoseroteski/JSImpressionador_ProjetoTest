export const turboLogger = (menssagem, textColor = "blue") => {
  const textStyle = `color:  ${textColor}`;
  console.log(`%c${menssagem}`, textStyle);
};
