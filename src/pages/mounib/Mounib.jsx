import React from 'react'

function Mounib() {
    const Footer = () => {

  return (

    <footer style={styles.footer}>

      <p>© {new Date().getFullYear()} MyWebsite. All rights reserved.</p>

      <div style={styles.links}>

        <a href="#">Home</a>

        <a href="#">About</a>

        <a href="#">Contact</a>

      </div>

    </footer>

  );

};}

const styles = {

  footer: {

    backgroundColor: "#222",

    color: "#fff",

    padding: "20px",

    textAlign: "center",

    position: "relative",

    bottom: 0,

    width: "100%",

    },

    links: {

    marginTop: "10px",

    display: "flex",

    justifyContent: "center",

    gap: "15px",}
    }
  return (
   <></>
  )


export default Mounib