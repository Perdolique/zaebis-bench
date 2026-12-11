const palette = {
  x: '#201039', w: '#fffbed', l: '#c4bcfe', v: '#9174de',
  p: '#ff96c3', r: '#fb3868', d: '#b41c62', y: '#ffe754',
  o: '#ff8b1c', b: '#4af3ff', a: '#9676fa', g: '#73ff8d'
}

function sprite(rows) {
  const image = document.createElement('canvas')
  image.width = Math.max(...rows.map(row => row.length))
  image.height = rows.length
  const pen = image.getContext('2d')
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (!palette[row[x]]) continue
      pen.fillStyle = palette[row[x]]
      pen.fillRect(x, y, 1, 1)
    }
  })
  return image
}

export const heart = sprite([
  '..xxxx..xxxx..',
  '.xppprxxpprrx.',
  'xrpwwrrrrrrrrx',
  'xrwrrrrrrrrrrx',
  'xrrrrrrrrrrrdx',
  'xrrrrrrrrrrrdx',
  '.xrrrrrrrrrdx.',
  '..xrrrrrrrdx..',
  '...xrrrrrdx...',
  '....xrrrdx....',
  '.....xrdx.....',
  '......xx......'
])

export const star = sprite([
  '......xx......',
  '.....xwyx.....',
  '.....xwyx.....',
  '....xwyyyx....',
  'xxxxwyyyyyxxxx',
  'xwwyyyyyyyyyox',
  '.xyyyxyyxyyox.',
  '..xyyxyyxyox..',
  '...xyyyyyox...',
  '..xyyyyyyyox..',
  '..xyyyxoyoox..',
  '..xyox.xxoxx..',
  '.xoxx.....xox.',
  '..x........x..'
])

export const gem = sprite([
  '..xxxxxxxxxx..',
  '.xbwbwwbwbbax.',
  'xbwbwbbbwbaavx',
  'xwwwwwwbbbbbbx',
  '.xbbxbbbbxaax.',
  '..xbxbbbbxax..',
  '...xaxbbxax...',
  '....xxbbxx....',
  '.....xaax.....',
  '......xx......'
])

export const cat = sprite([
  '...xx.........xx...',
  '..xwwx.......xwwx..',
  '..xwpwx.....xwpwx..',
  '..xwppwxxxxxwppwx..',
  '..xwwwwwwwwwwwwwx..',
  '.xwwwwwwwwwwwwwwwx.',
  '.xwwwwwwwwwwwwwwwx.',
  'xwwwwxwwwwwwwxwwwwx',
  'xwwwwxwwwwwwwxwwwwx',
  'xwwppwwwwxwwwwppwwx',
  'xwwwwwwxwxwxwwwwwlx',
  '.xwwwwwwxwxwwwwwlx.',
  '..xllwwwwwwwwwllx..',
  '...xxlllllllllxx...',
  '.....xxxxxxxxx.....'
])

export const coolCat = sprite([
  '...xx.........xx...',
  '..xwwx.......xwwx..',
  '..xwpwx.....xwpwx..',
  '..xwppwxxxxxwppwx..',
  '..xwwwwwwwwwwwwwx..',
  '.xwwwwwwwwwwwwwwwx.',
  '.xxxxxxxxxxxxxxxxx.',
  'xwxwwxxxxwxxwxxxxwx',
  'xwxxwwxxxwxxxwxxxwx',
  'xwwxxxxxwwwxxxxxwwx',
  'xwwwwwwwwxwwwwwwwlx',
  '.xwwwwwxwxwxwwwwlx.',
  '..xllwwwxrxwwwllx..',
  '...xxllllxllllxx...',
  '.....xxxxxxxxx.....'
])

export const saucer = sprite([
  '........xxxxxxx........',
  '.......xgbbbbgax.......',
  '......xbwwbbbbgax......',
  '.....xbwbgxxxbgvax.....',
  '.....xbbxgggggxvax.....',
  '.....xbxgxgggxgxvx.....',
  '....xvaxgggggggxavx....',
  '..xxwwwwwwwwwwwwwwwxx..',
  '.xllaaallaaallaaallllx.',
  'xvvyvvvvyvvvyvvvvvyvvvx',
  'xaaoyaaoyaaoyaaaooyaaax',
  '.xxvvvvvvvvvvvvvvvvvxx.',
  '...xxxxbbbbbbbbbxxxx...',
  '.......xxxxxxxxx.......'
])
