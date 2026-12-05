export const data = {
    posts: [
        {
            id: 1,
            title: 'Post 1',
            text: 'abracadabra',
            comments: [
                {id: 1, userId: 1, text: 'text text'},
                {id: 2, userId: 2, text: 'i love abracadabra'},
            ]
        },
        {
            id: 2,
            title: 'Post 2',
            text: 'abracadabra',
            comments: []
        },
        {
            id: 3,
            title: 'Post 3',
            text: 'abracadabra',
            comments: []
        },
        {
            id: 4,
            title: 'Post 4',
            text: 'abracadabra',
            comments: [
                {id: 2, userId: 2, text: 'i love abracadabra'}
            ]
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
        {
            id: 4,
            login: 'likazavr',
            name: 'Lika'
        },
    ]
}