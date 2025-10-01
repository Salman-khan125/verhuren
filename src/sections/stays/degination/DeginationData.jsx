"use client"

const deginationData = [
    {
        name:"Isle of Wight",
        properties:"993 properties"
    },
    {
        name:"Tenerife",
        properties:"9,601 properties"
    },
    {
        name:"Hawaii",
        properties:"5,516 properties"
    },
    {
        name:"Texel",
        properties:"413 properties"
    },
    {
        name:"Mykonos",
        properties:"1,452 properties"
    },
    {
        name:"Isle of Wight",
        properties:"993 properties"
    },
    {
        name:"Bali",
        properties:"Ibiza"
    },
    {
        name:"Isle of Wight",
        properties:"993 properties"
    },
    {
        name:"Isle of Wight",
        properties:"993 properties"
    },
    {
        name:"Isle of Wight",
        properties:"993 properties"
    },
]

const DeginationData = () => {
    
    return (
        <div>
            {deginationData && <div style={{ marginTop: "-10px", display: "grid", gridGap: "20px", gridTemplateColumns: "auto auto auto auto" }}>
                {
                    deginationData.map((el) => {
                        return <div key={el.name} style={{ marginBottom: "-33px", padding: "0" }}>
                            <p style={{ color: "#4A9AD4", marginBottom: "-12px", fontSize: "15px" }}>{el.name}</p>
                            <p style={{ color: "#A5A5A5",marginTop: 10, fontSize: "14px" }}>{el.properties}</p>
                        </div>
                    })
                }
            </div>

            }

        </div>
    )
}

export default DeginationData