import React from 'react'

export const Small = React.memo(({ value }) => {

    console.log('volvi a llamar');

    return (
        <small>{value}</small>
    )
});
