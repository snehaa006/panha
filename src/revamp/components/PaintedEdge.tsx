interface PaintedEdgeProps {
  /** Which side of the parent section the brushed edge sits on. */
  side: 'top' | 'bottom'
  variant?: 1 | 2
}

/** A rolling, brush-dabbed boundary where a painting meets the page. */
export default function PaintedEdge({ side, variant = 1 }: PaintedEdgeProps) {
  return <span aria-hidden="true" className={`rv-edge rv-edge-${side} rv-edge-v${variant}`} />
}
