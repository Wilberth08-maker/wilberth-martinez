import { Camera, CirclePlay, ExternalLink, FileText, Music2 } from 'lucide-react'
import { GithubIcon } from './BrandIcons.jsx'

// Ícono por tipo de enlace de proyecto (tarjeta y lámina).
export const LINK_ICON = {
  demo: (p) => <ExternalLink {...p} aria-hidden="true" />,
  repo: (p) => <GithubIcon {...p} />,
  video: (p) => <CirclePlay {...p} aria-hidden="true" />,
  music: (p) => <Music2 {...p} aria-hidden="true" />,
  photo: (p) => <Camera {...p} aria-hidden="true" />,
  pdf: (p) => <FileText {...p} aria-hidden="true" />,
}
