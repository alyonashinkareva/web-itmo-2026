export const data = {
    posts: [
        {
            id: 1,
            title: 'Post 1',
            text: 'abracadabra',
            userId: 1,
            comments: [{id: 1, userId: 2, text: 'Nice post!'}]
        },
        {
            id: 2,
            title: 'Post 2',
            text: 'abracadabra',
            userId: 2,
            comments: []
        },
        {
            id: 3,
            title: 'Post 3',
            text: 'abracadabra',
            userId: 3,
            comments: []
        },
        {
            id: 4,
            title: 'Post 4',
            text: 'abracadabra',
            userId: 1,
            comments: [{id: 1, userId: 2, text: 'Thanks for sharing.'}, {id: 2, userId: 3, text: 'Interesting!'}]
        },
    ],
    users: [
        {
            id: 1,
            login: 'pavladog',
            name: 'Vlad Rozhko'
        },
        {
            id: 2,
            login: 'slovechkin',
            name: 'Slava Rybin'
        },
        {
            id: 3,
            login: 'ghstfc',
            name: 'Max Merkulov'
        },
    ]
}