


$sourceFolder = 'D:\DotNetProjects\Angular5Template';
$destinationFolder = 'H:\MAMAN\Reuse\Template2019\AM_AlmostHit';

$exclude = [RegEx] '(X*packages\\|X*node_modules\\|X*bin\\|X*dist\\|X*obj\\|X*.vssscc|X*.vspscc)'

# Clean Destination
# Remove-Item $destinationFolder -Recurse -Force

# Copy Files
Get-ChildItem -Path $sourceFolder -Recurse | 
Where-Object { $_.FullName -notmatch $exclude } |
ForEach-Object { 
    $dest = $destinationFolder + $_.FullName.Substring($sourceFolder.Length)
    If(!($dest.Contains('.')) -and !(Test-Path $dest)) {
        New-Folder $dest;
    }
    Copy-Item $_.FullName -Destination $dest -Force;
}

#Remove TFS Section

$tfsSection = [RegEx] 'GlobalSection\(TeamFoundationVersionControl\).*?EndGlobalSection'
(Get-Content $destinationFolder\AM_AlmostHit.sln) -replace $tfsSection | Out-File $destinationFolder\AM_AlmostHit.sln;

