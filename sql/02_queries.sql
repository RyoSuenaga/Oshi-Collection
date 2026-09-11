insert into items (title, category, description)
values ('夜のポツダム広場', '作品', 'レッサーユリィの作品'),
       ('レッサーユリィ', '画家', 'ドイツの画家'),
       ('ゴッホ', '画家', 'オランダの画家');

insert into comments (item_id, body, stars)
values (2, '名画家',5),
       (1, '隠れた名画',5),
       (1, 'マグネット買った',5),
       (3, 'ひまわりが好き',4);

select items.title, comments.body, comments.stars
from items
join comments on comments.item_id = items.id
where comments.stars = 5
order by items.title asc;