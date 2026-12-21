const Footer = () => {

    const year = new Date().getFullYear()
  return (
    <footer >
        <p>
            &copy; {year} shelf
        </p>
    </footer>
  )
}

export default Footer
