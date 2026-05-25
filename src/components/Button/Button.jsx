import './Button.scss';
import classNames from 'classnames';
import Icon from '@/components/Icon/Icon';

const Button = (props) => {
  const {
    className,
    type  = 'button',
    href,
    target,
    
    //(default) | (transparent) | (black-10)
    mode = '',
    label,
    isLableHidden = false,
    iconName,
    iconPosition = 'before',
    hasFillIcon,
    extraAttrs,
  } = props

  const isLink = href !== undefined
  const Component = isLink ? 'a' : 'button'
  const linkProps = {href, target}
  const buttonProps = { type }
  const specificProps = isLink ? linkProps : buttonProps
  const title = isLableHidden ? label : undefined
  const iconComponent = iconName && <Icon className="button__icon" name={iconName} hasFill={hasFillIcon}/>

  return (
    <Component
    className={classNames(className, 'button', {[`button--${mode}`]: mode,})}
    title = {title}
    aria-label={title}
    {...specificProps}
    {...extraAttrs}
    >
      {iconPosition === 'before' && iconComponent}
      {!isLableHidden && (
        <span className='button__label'>{label}</span>
      )}
      {iconPosition === 'after' && iconComponent}
    </Component>
  )
}

export default Button