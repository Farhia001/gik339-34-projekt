DROP TABLE IF EXISTS books;
CREATE TABLE IF NOT EXISTS books(
   id    INTEGER  NOT NULL PRIMARY KEY AUTOINCREMENT
  ,title VARCHAR(30) NOT NULL
  ,author  VARCHAR(20) NOT NULL
  ,year  INTEGER NOT NULL
  ,available   VARCHAR(6) NOT NULL
);
INSERT INTO books(id,title,author,year,available) VALUES (1,'1984','George Orwell', 1949,'green');
INSERT INTO books(id,title,author,year,available) VALUES (2,'Of Mice and Men','John Steinbeck', 1937,'red');
INSERT INTO books(id,title,author,year,available) VALUES (3,'The Help','Kathryn Stockett', 2009,'green');
INSERT INTO books(id,title,author,year,available) VALUES (4,'A Game of Thrones','George R.R. Martin', 1996,'red');
INSERT INTO books(id,title,author,year,available) VALUES (5,'Gone Girl','Gillian Flynn', 2012,'green');
INSERT INTO books(id,title,author,year,available) VALUES (6,'Bröderna Lejonhjärta','Astrid Lindgren', 1973,'red');
INSERT INTO books(id,title,author,year,available) VALUES (7,'The Kite Runner','Khaled Hosseini', 2003 ,'green');
INSERT INTO books(id,title,author,year,available) VALUES (8,'The Hunger Games','Suzanne Collins', 2008 ,'green');
INSERT INTO books(id,title,author,year,available) VALUES (9,'The Secret History','Donna Tartt', 1992,'red');
INSERT INTO books(id,title,author,year,available) VALUES (10,'Never Let Me Go','Kazuo Ishiguro', 2005,'green');


select * from books;