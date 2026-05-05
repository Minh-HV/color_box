import ColorBox from "./ColorBox";
import "./ColorBoxGrid.css"


function BoxGrid({colors}) {
    const boxes = [];
    for ( let i = 0; i < 25; i++ ) {
        boxes.push(<ColorBox colors={colors}/>);
    }
    return (
        <div className="BoxGrid">{boxes}</div>
    )
}

export default BoxGrid;