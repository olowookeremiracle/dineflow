import { cn } from '../../lib/cn.js'

export default function Container({ wide = false, className, children, ...rest }) {
  return (
    <div className={cn(wide ? 'container-wide' : 'container-page', 'gutter-x', className)} {...rest}>
      {children}
    </div>
  )
}
