--------------------------------------------------------
--  DDL for Table TILES
--------------------------------------------------------

  CREATE TABLE "TAPY"."TILES" 
   (	"ID" VARCHAR2(20 BYTE), 
	"NAME" VARCHAR2(200 BYTE), 
	"DESCRIPTION" VARCHAR2(2000 BYTE), 
	"ICON" VARCHAR2(100 BYTE), 
	"TAGS" VARCHAR2(2000 BYTE), 
	"CREATED" DATE
   ) ;
   
REM INSERTING into TAPY.TILES
SET DEFINE OFF;
Insert into TAPY.TILES (ID,NAME,DESCRIPTION,ICON,TAGS,CREATED) values ('1000','אריח כלשהו','שששששששששש','icon-iai-place','with data',to_date('15/05/2019 14:23:56','DD/MM/RRRR HH24:MI:SS'));
Insert into TAPY.TILES (ID,NAME,DESCRIPTION,ICON,TAGS,CREATED) values ('1001','עוד אחד','עגכעגכ דגכעי יגכעי ','icon-iai-home','tag1;tag2',to_date('15/05/2019 14:27:51','DD/MM/RRRR HH24:MI:SS'));
Insert into TAPY.TILES (ID,NAME,DESCRIPTION,ICON,TAGS,CREATED) values ('1002','השלישי','ככ רע דכי ','icon-iai-meeting','tag2;with data',to_date('15/05/2019 14:31:55','DD/MM/RRRR HH24:MI:SS'));
--------------------------------------------------------
--  DDL for Index TILES_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "TAPY"."TILES_PK" ON "TAPY"."TILES" ("ID") ;

--------------------------------------------------------
--  Constraints for Table TILES
--------------------------------------------------------

  ALTER TABLE "TAPY"."TILES" MODIFY ("ID" NOT NULL ENABLE);
  ALTER TABLE "TAPY"."TILES" ADD CONSTRAINT "TILES_PK" PRIMARY KEY ("ID");
  
  
  --------------------------------------------------------
--  DDL for Table TILE_COMPONENTS
--------------------------------------------------------

  CREATE TABLE "TAPY"."TILE_COMPONENTS" 
   (	"ID" VARCHAR2(20 BYTE), 
	"A" VARCHAR2(20 BYTE), 
	"B" VARCHAR2(20 BYTE), 
	"C" VARCHAR2(20 BYTE), 
	"D" VARCHAR2(20 BYTE), 
	"E" VARCHAR2(20 BYTE)
   ) ;
   
REM INSERTING into TAPY.TILE_COMPONENTS
SET DEFINE OFF;
Insert into TAPY.TILE_COMPONENTS (ID,A,B,C,D,E) values ('1000','SimpleNumber','SummarizedDataRow','TileDefault','TileDefault','DirectionApproval');
Insert into TAPY.TILE_COMPONENTS (ID,A,B,C,D,E) values ('1001','SimpleNumber','SummarizedDataRow','TileDefault','TileDefault','DirectionApproval');
Insert into TAPY.TILE_COMPONENTS (ID,A,B,C,D,E) values ('1002','SimpleNumber','SummarizedDataRow','TileDefault','TileDefault','DirectionApproval');
--------------------------------------------------------
--  DDL for Index TILE_COMPONENTS_PK
--------------------------------------------------------

  CREATE UNIQUE INDEX "TAPY"."TILE_COMPONENTS_PK" ON "TAPY"."TILE_COMPONENTS" ("ID") ;
--------------------------------------------------------
--  Constraints for Table TILE_COMPONENTS
--------------------------------------------------------

  ALTER TABLE "TAPY"."TILE_COMPONENTS" MODIFY ("ID" NOT NULL ENABLE);
  ALTER TABLE "TAPY"."TILE_COMPONENTS" ADD CONSTRAINT "TILE_COMPONENTS_PK" PRIMARY KEY ("ID");

  --------------------------------------------------------
--  DDL for Table USER_TILES
--------------------------------------------------------

  CREATE TABLE "TAPY"."USER_TILES" 
   (	"TILE_ID" VARCHAR2(20 BYTE), 
	"USER_ID" VARCHAR2(20 BYTE), 
	"ISMANDATORY" VARCHAR2(20 BYTE) DEFAULT 'false', 
	"ORDERVALUE" NUMBER, 
	"BANKSTATE" NUMBER DEFAULT 0, 
	"POS_X" NUMBER DEFAULT 1, 
	"POS_Y" NUMBER, 
	"SIZE_X" NUMBER, 
	"SIZE_Y" NUMBER
   );
   
REM INSERTING into TAPY.USER_TILES
SET DEFINE OFF;
Insert into TAPY.USER_TILES (TILE_ID,USER_ID,ISMANDATORY,ORDERVALUE,BANKSTATE,POS_X,POS_Y,SIZE_X,SIZE_Y) values ('1000','default','false',1,1,2,1,3,3);
Insert into TAPY.USER_TILES (TILE_ID,USER_ID,ISMANDATORY,ORDERVALUE,BANKSTATE,POS_X,POS_Y,SIZE_X,SIZE_Y) values ('1001','default','true',2,2,2,2,1,1);
Insert into TAPY.USER_TILES (TILE_ID,USER_ID,ISMANDATORY,ORDERVALUE,BANKSTATE,POS_X,POS_Y,SIZE_X,SIZE_Y) values ('1002','default','false',3,0,2,2,0,2);
Insert into TAPY.USER_TILES (TILE_ID,USER_ID,ISMANDATORY,ORDERVALUE,BANKSTATE,POS_X,POS_Y,SIZE_X,SIZE_Y) values ('1002','00787143','false',3,1,4,2,3,1);
Insert into TAPY.USER_TILES (TILE_ID,USER_ID,ISMANDATORY,ORDERVALUE,BANKSTATE,POS_X,POS_Y,SIZE_X,SIZE_Y) values ('1001','00787143','True',2,1,4,1,3,1);
Insert into TAPY.USER_TILES (TILE_ID,USER_ID,ISMANDATORY,ORDERVALUE,BANKSTATE,POS_X,POS_Y,SIZE_X,SIZE_Y) values ('1000','00787143','False',1,1,0,0,2,2);
--------------------------------------------------------
--  Constraints for Table USER_TILES
--------------------------------------------------------

  ALTER TABLE "TAPY"."USER_TILES" MODIFY ("TILE_ID" NOT NULL ENABLE);
  ALTER TABLE "TAPY"."USER_TILES" MODIFY ("USER_ID" NOT NULL ENABLE);

  
  --------------------------------------------------------
--  DDL for Package PKG_TILES
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE PACKAGE "TAPY"."PKG_TILES" is 
TYPE CURTYPE IS REF CURSOR;
  /* TODO enter package declarations (types, exceptions, methods etc) here */ 
  procedure dashboard(p_userId IN varchar2, p_result OUT  CURTYPE);
  Procedure UpdateDashboard(pTileId  IN varchar2,pRow IN number,pCol IN number,pPosX IN number,
    pPosY IN number,pBankState IN number,pIsMandatory IN varchar2,pOrderValue IN number,pUserId IN varchar2);
END PKG_TILES;

/

--------------------------------------------------------
--  DDL for Package Body PKG_TILES
--------------------------------------------------------

  CREATE OR REPLACE EDITIONABLE PACKAGE BODY "TAPY"."PKG_TILES" is
 procedure dashboard(p_userId IN varchar2, p_result OUT  CURTYPE) is
    actualUserId varchar2(10);
    isUserExists number;
    BEGIN
     select count(s.user_id)
       into isUserExists
         FROM TAPY.USER_tiles s
         where s.user_id = p_userid;

     if(isUserExists > 0) then
      actualUserId:=p_userid;
     else
      actualUserId:='default';
     end if;
  open p_result for
   SELECT
     TAPY.TILES.name,
     TAPY.TILES.description,
     TAPY.TILES.icon,
     TAPY.TILES.tags,
     TAPY.TILES.id,
     TAPY.TILE_components.a,
     TAPY.TILE_components.b,
     TAPY.TILE_components.c,
     TAPY.TILE_components.d,
     TAPY.TILE_components.e,
     TAPY.USER_tiles.ismandatory,
     TAPY.USER_tiles.ordervalue,
     TAPY.USER_tiles.bankstate,
     TAPY.USER_tiles.pos_x,
     TAPY.USER_tiles.pos_y,
     TAPY.USER_tiles.size_x,
     TAPY.USER_tiles.size_y
 FROM
     TAPY.TILE_components
     INNER JOIN TAPY.TILES ON TAPY.TILE_components.id = TAPY.TILES.id
     INNER JOIN TAPY.USER_tiles ON TAPY.TILES.id = TAPY.USER_tiles.tile_id
 WHERE
     TAPY.USER_tiles.user_id = actualUserId
 union
 SELECT
     TAPY.TILES.name,
     TAPY.TILES.description,
     TAPY.TILES.icon,
     TAPY.TILES.tags,
     TAPY.TILES.id,
     TAPY.TILE_components.a,
     TAPY.TILE_components.b,
     TAPY.TILE_components.c,
     TAPY.TILE_components.d,
     TAPY.TILE_components.e,
     TAPY.USER_tiles.ismandatory,
     TAPY.USER_tiles.ordervalue,
     TAPY.USER_tiles.bankstate,
     TAPY.USER_tiles.pos_x,
     TAPY.USER_tiles.pos_y,
     TAPY.USER_tiles.size_x,
     TAPY.USER_tiles.size_y
 FROM
     TAPY.TILE_components
     INNER JOIN TAPY.TILES ON TAPY.TILE_components.id = TAPY.TILES.id
     INNER JOIN TAPY.USER_tiles ON TAPY.TILES.id = TAPY.USER_tiles.tile_id
 WHERE
     TAPY.USER_tiles.user_id = 'default'
 and TAPY.USER_tiles.tile_id not in (select tile_id from TAPY.USER_tiles where user_id = actualUserId)
      ;
 end;
 
 Procedure UpdateDashboard
(pTileId  IN varchar2,
pRow      IN number,
pCol      IN number,
pPosX    IN number,
pPosY    IN number,
pBankState IN number,
pIsMandatory IN varchar2,
pOrderValue IN number,
pUserId   IN varchar2)

is

begin
        
         merge into TAPY.USER_tiles tiles
          using (select pTileId as tile, pUserId as uuser, 
                 pBankState as BankState, pIsMandatory as IsMandatory, 
                 pOrderValue as OrderValue, pCol as cCol, pRow as rrow, 
                 pPosX as PosX, pPosY as PosY from dual) params
          on (tiles.tile_id = pTileId and tiles.user_id = pUserId )
          when matched then update
           set  tiles.bankstate = params.BankState,
                tiles.pos_x = params.PosX,
                tiles.pos_y = params.PosY,
                tiles.size_x = params.cCol,
                tiles.size_y = params.rRow
          when not matched then insert 
           (TILE_ID, USER_ID, ISMANDATORY, ORDERVALUE, BANKSTATE, POS_X, POS_Y, SIZE_X, SIZE_Y)
           values
           (params.tile, params.uuser, params.IsMandatory, params.OrderValue, params.BankState, params.PosX, 
           params.PosY, params.cCol, params.rRow);


end UpdateDashboard;

END PKG_TILES;

/
