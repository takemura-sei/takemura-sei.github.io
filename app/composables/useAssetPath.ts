/**
 * public/ 配下のファイルへのパスに baseURL を付ける。
 * GitHub Pages で /リポジトリ名/ 配下に公開しても画像が表示されるようにするため。
 *   useAssetPath()('/images/works/pokedex.png') → '/portfolio/images/works/pokedex.png'
 */
export function useAssetPath() {
  const { baseURL } = useRuntimeConfig().app
  return (path: string) => `${baseURL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`
}
