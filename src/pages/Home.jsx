import PixelTree, { TREE_PALETTES } from '../components/PixelTree.jsx'

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <h1 className="hero-title">Voice<em>Mark</em></h1>
        <p className="hero-sub">Amplifying women's stories through art</p>
      </section>
      <div className="treeline" aria-hidden="true">
        {TREE_PALETTES.map(p => (
          <PixelTree key={p} palette={p} />
        ))}
      </div>
    </>
  )
}
