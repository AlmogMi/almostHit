using DAL;
using Models;
using Models.Example;
using System;
using System.Collections.Generic;
using System.Data;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Threading.Tasks;

namespace BL
{
    public static class ExampleManager
    {
        #region SapInt
        public static List<SapInt> GetSapInts(string interfaceGroup, string interfaceResponsible, Enums.InterfaceDirection interfaceDirection, string categoryResponsible, int top)
        {
            try
            {
                DataTable dt = ExampleDal.GetSapInts(interfaceGroup, interfaceResponsible, (int)interfaceDirection, categoryResponsible, top);
                return dt.Rows.OfType<DataRow>().Select(r => new SapInt(r)).ToList();

            }
            catch(Exception ex)
            {
                throw ex;
            }
        }

        public static SapInt GetSapInt(int id)
        {
            try
            {
                DataTable dt = ExampleDal.GetSapInt(id);
                return dt.AsEnumerable().Select(r => new SapInt(r)).FirstOrDefault();

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public static SapInt InsertSapInt(SapInt sapInt)
        {
            try
            {
                DataTable dt = ExampleDal.InsertSapInt(sapInt.InterfaceGroup, sapInt.InterfaceName, sapInt.InterfaceDesc, 
                    (int)sapInt.InterfaceDirection, sapInt.InterfaceResponsible, sapInt.CategoryResponsible);

                return dt.AsEnumerable().Select(r => new SapInt(r)).FirstOrDefault();

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }



        public static SapInt UpdateSapInt(int id, SapInt sapInt)
        {
            try
            {
                DataTable dt = ExampleDal.UpdateSapInt(id, sapInt.LastUpdate, (int)sapInt.InterfaceDirection, sapInt.Completed, sapInt.InProgress,
                    sapInt.Delayed, sapInt.Failed, sapInt.FailedNotTreated);
                return dt.AsEnumerable().Select(r => new SapInt(r)).FirstOrDefault();

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public static void DeleteSapInt(int id)
        {
            try
            {
                bool success = ExampleDal.DeleteSapInt(id);

            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
        #endregion

        #region Hana

        //public static string GetHanaData()
        //{
        //    try
        //    {
        //        var res = ExampleDal.GetHanaData();
        //        return "Success";
        //    }
        //    catch
        //    {

        //    }
        //    return "Fail";
        //}

        #endregion

        #region Files
        private const string FILE_DIRECTORY_PATH = @"D:\Temp\uploadFiles";

        public static  byte[] GetFile(string fileName)
        {
            string pathDirectory = FILE_DIRECTORY_PATH;
            string path = Path.Combine(pathDirectory, fileName);
           
            if (File.Exists(path))
            {
                return File.ReadAllBytes(path);
            }

            return new byte[] { };
        }

        public static FileStream GetFileStream(string fileName)
        {
            string pathDirectory = FILE_DIRECTORY_PATH;
            string path = Path.Combine(pathDirectory, fileName);

            if (File.Exists(path))
            {
                return File.OpenRead(path);
            }

            return null;
        }


        public static async Task<bool> UploadFile(string fileName, string fileType, Stream fileContentStream)
        {
            using (HttpClient httpClient = new HttpClient())
            {
                var fileContent = new StreamContent(fileContentStream);
                fileContent.Headers.ContentDisposition = new ContentDispositionHeaderValue("form-data")
                {
                    Name = "\"file\"",
                    FileName = "\"" + fileName + "\""
                };
                //fileContent.Headers.ContentType = new MediaTypeHeaderValue(fileType);
                fileContent.Headers.ContentLength = fileContentStream.Length;
                try
                {
                    var res = await httpClient.PostAsync("https://someUrl", fileContent);
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
            return true;
        }

        public static bool SaveFileInDB(string fileName, byte[] fileContentByteArray)
        {
            DAL.ExampleDal.SaveFile(fileName, fileContentByteArray);
            return true;
        }

        public static async Task<bool> SaveFile(string fileName, Stream fileContentStream)
        {
            string pathDirectory = FILE_DIRECTORY_PATH;
            string path = Path.Combine(pathDirectory, fileName);
            try
            {
                if (File.Exists(path))
                {
                    File.Delete(path);
                }
               using (FileStream fileStream = File.Create(path))
                {
                    await fileContentStream.CopyToAsync(fileStream);
                }
            }
            catch (Exception ex)
            {
                
            }
            return true;
        }
        #endregion Files
    }
}
