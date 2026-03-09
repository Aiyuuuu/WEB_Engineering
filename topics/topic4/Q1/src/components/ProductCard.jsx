import styles from "./ProductCard.module.css"

function  ProductCard(props) {
    return(
        <div className={styles.mainDiv}>
            <img src={props.img} alt="img" />
            <p className={styles.title}>{props.title}</p>
            <p className={styles.price}>{props.price}$</p>
        </div>
    )
}
export default ProductCard


