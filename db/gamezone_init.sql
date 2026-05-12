-- GameZoneDB initialization script
-- Creates database, table and inserts seed data (idempotent)

IF DB_ID('GameZoneDB') IS NULL
BEGIN
    PRINT 'Creating database GameZoneDB';
    CREATE DATABASE GameZoneDB;
END
GO

USE GameZoneDB;
GO

IF OBJECT_ID('dbo.video_game','U') IS NULL
BEGIN
    PRINT 'Creating table dbo.video_game';
    CREATE TABLE dbo.video_game (
        id BIGINT IDENTITY(1,1) PRIMARY KEY,
        title NVARCHAR(255) NOT NULL,
        genre NVARCHAR(100) NULL,
        platform NVARCHAR(100) NULL,
        studio NVARCHAR(150) NULL,
        release_year INT NULL,
        price DECIMAL(10,2) NULL,
        stock INT NULL,
        rating DECIMAL(3,1) NULL,
        image_url NVARCHAR(500) NULL,
        description NVARCHAR(MAX) NULL
    );
END
GO

-- Seed data (only insert if title not already present)
IF NOT EXISTS (SELECT 1 FROM dbo.video_game WHERE title = 'Halo Infinite')
BEGIN
    INSERT INTO dbo.video_game (title,genre,platform,studio,release_year,price,stock,rating,image_url,description)
    VALUES ('Halo Infinite','Shooter','Xbox','343 Industries',2021,59.99,100,8.5,'https://example.com/halo.jpg','Sci-fi epic shooter');
END

IF NOT EXISTS (SELECT 1 FROM dbo.video_game WHERE title = 'Elden Ring')
BEGIN
    INSERT INTO dbo.video_game (title,genre,platform,studio,release_year,price,stock,rating,image_url,description)
    VALUES ('Elden Ring','RPG','PC','FromSoftware',2022,69.99,50,9.5,'https://example.com/elden.jpg','Open-world action RPG');
END

IF NOT EXISTS (SELECT 1 FROM dbo.video_game WHERE title = 'Zelda: Breath of the Wild')
BEGIN
    INSERT INTO dbo.video_game (title,genre,platform,studio,release_year,price,stock,rating,image_url,description)
    VALUES ('Zelda: Breath of the Wild','Adventure','Switch','Nintendo',2017,59.99,25,9.8,'https://example.com/zelda.jpg','Open-air exploration');
END
GO

PRINT 'GameZoneDB initialization complete.';
