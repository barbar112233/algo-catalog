# this script should run in the external remote repo, like so ./commits-transfer/collect-commits.sh
# with the hash of the last commit that inserted at the previous commits transformation
#  make sure and perfom the following points:
# - you have the hash of last commit of the previous transformation
# - the branch that you want to collect commits from it, is pulled from server
# - you run it from the root of the repository thus it produced the output files in the correct place
# - if you want to collect commits from another git branch, just change it hard coded in the script
git format-patch -o ../patches $1..master

# for f in ../patches/*.patch; do mv "$f" "${f%.patch}.txt"; done
tar -czf ../zipped/patches.tar.gz ../patches/