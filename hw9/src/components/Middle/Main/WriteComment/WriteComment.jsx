import React, {useRef, useState} from 'react'

const WriteComment = ({onAddComment}) => {

    const textInputRef = useRef(null)
    const [error, setError] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        const text = textInputRef.current.value.trim()

        if (text.length === 0) {
            setError('Comment cannot be empty')
            return
        }

        onAddComment(text)
        textInputRef.current.value = ''
        setError('')
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="comment-text">Your comment</label>
            </div>
            <textarea
                id="comment-text"
                rows={4}
                ref={textInputRef}
                onChange={() => setError('')}
            />
            {error && <div>{error}</div>}
            <div>
                <button type="submit">Add comment</button>
            </div>
        </form>
    )
}

export default WriteComment