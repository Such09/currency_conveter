import { useEffect, useState } from 'react'


export function UseFetch(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function getData() {
      let res = await fetch(url)
      let ans = await res.json()

      setData(ans)
    }

    getData()
  }, [url])

  return data
}

