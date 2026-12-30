type BoxArtProps = { name?: string };

const ART: Record<string, JSX.Element> = {
  window: (
    <>
      <path d="M20 40h160v24H20z" />
      <path className="alt" d="M20 72h100v88H20z" />
      <path d="M128 72h52v40h-52zM128 120h52v40h-52z" />
    </>
  ),
  steps: (
    <>
      <path d="M20 140h40v30H20zM60 110h40v60H60z" />
      <path className="alt" d="M100 70h40v100h-40z" />
      <path d="M140 30h40v140h-40z" />
    </>
  ),
  orbit: (
    <>
      <circle cx="72" cy="100" r="52" />
      <circle className="alt" cx="128" cy="100" r="52" />
      <path className="cut" d="M100 56a52 52 0 0 1 0 88 52 52 0 0 1 0-88z" />
    </>
  ),
  halfOrbit: (
    <>
      <path d="M100 48a52 52 0 0 0 0 104z" />
      <circle className="line" cx="100" cy="100" r="76" />
      <path className="alt" d="M100 24a76 76 0 0 1 0 152z" />
    </>
  ),
  card: (
    <>
      <rect x="16" y="50" width="168" height="104" rx="14" />
      <path className="alt" d="M16 74h168v22H16z" />
      <rect className="cut" x="34" y="116" width="36" height="22" rx="4" />
    </>
  ),
  vault: (
    <>
      <path d="M100 24l80 56H20z" />
      <path className="alt" d="M32 90h28v60H32zM86 90h28v60H86zM140 90h28v60h-28z" />
      <path d="M20 158h160v18H20z" />
    </>
  ),
  wheel: (
    <>
      <circle cx="100" cy="100" r="80" />
      <circle className="alt" cx="100" cy="100" r="54" />
      <path className="cut" d="M94 46h12v108H94zM46 94h108v12H46z" />
      <circle cx="100" cy="100" r="18" />
    </>
  ),
  rows: (
    <>
      <path d="M20 28h160v26H20zM20 96h160v26H20z" />
      <path className="alt" d="M20 62h74v26H20zM102 62h78v26h-78zM20 130h114v26H20z" />
    </>
  ),
  tree: (
    <>
      <path d="M100 40c22 0 26 24 34 44 10 22 26 30 26 54 0 26-26 42-60 42s-60-16-60-42c0-24 16-32 26-54 8-20 12-44 34-44z" />
      <path className="alt" d="M102 42c0-22 16-34 42-34 0 22-16 34-42 34z" />
    </>
  ),
  gear: (
    <>
      <path d="M82 18h36v164H82zM18 82h164v36H18z" />
      <path d="M82 18h36v164H82zM18 82h164v36H18z" transform="rotate(45 100 100)" />
      <circle className="alt" cx="100" cy="100" r="46" />
      <circle className="cut" cx="100" cy="100" r="20" />
    </>
  ),
  tiles: (
    <>
      <path d="M22 22h74v74H22zM104 104h74v74h-74z" />
      <path className="alt" d="M104 22h33v33h-33zM145 63h33v33h-33zM22 104h74v33H22z" />
      <path d="M145 22h33v33h-33zM104 63h33v33h-33zM22 145h33v33H22z" />
    </>
  ),
  pixels: (
    <>
      <path d="M20 20h32v32H20zM84 20h32v32H84zM52 52h32v32H52zM148 52h32v32h-32zM20 116h32v32H20zM116 148h32v32h-32z" />
      <path className="alt" d="M84 84h32v32H84zM116 52h32v32h-32zM52 148h32v32H52zM148 116h32v32h-32z" />
    </>
  ),
  bolt: (
    <>
      <circle className="alt" cx="100" cy="100" r="80" />
      <path d="M116 12L48 112h44l-12 76 72-104h-46z" />
    </>
  ),
  barcode: (
    <>
      <path d="M20 30h12v140H20zM40 30h6v140h-6zM56 30h20v140H56zM112 30h6v140h-6zM126 30h18v140h-18zM168 30h12v140h-12z" />
      <path className="alt" d="M86 30h14v140H86zM152 30h8v140h-8z" />
    </>
  ),
  cross: (
    <>
      <path d="M72 20h56v160H72z" />
      <path className="alt" d="M20 72h160v56H20z" />
      <circle className="cut" cx="100" cy="100" r="16" />
    </>
  ),
};

const BoxArt = ({ name = 'rows' }: BoxArtProps) => (
  <svg className="box-art" viewBox="0 0 200 200" aria-hidden="true">
    {ART[name] ?? ART.rows}
  </svg>
);

export default BoxArt;
