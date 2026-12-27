// Foto e currículo servidos a partir de public/ para manter o bundle JS enxuto e aproveitar cache HTTP.
export const FOTO = './foto.jpg'

export async function baixarCurriculo() {
  const a = document.createElement('a')
  a.href = './curriculo.pdf'
  a.download = 'curriculo-guilherme-broggio-sousa.pdf'
  a.click()
}
