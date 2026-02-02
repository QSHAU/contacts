export const CrossIcon = ({size = 12}: {size?: number}) => {
    return (
        <svg width={size} height={size} viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L13 13" stroke="#5F5F5F" strokeWidth="2" strokeLinecap="round"/>
            <path d="M1 13L13 1" stroke="#5F5F5F" strokeWidth="2" strokeLinecap="round"/>
        </svg>
    )
}