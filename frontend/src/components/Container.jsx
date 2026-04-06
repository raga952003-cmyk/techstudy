const Container = ({ children, maxWidth = '1280px', padding = true }) => {
  const styles = {
    width: '100%',
    maxWidth: maxWidth,
    margin: '0 auto',
    padding: padding ? '0 24px' : '0'
  }

  return <div style={styles}>{children}</div>
}

export default Container
