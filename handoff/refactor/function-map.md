# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,456、ページの関数の一番上の関数 1,810、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24845 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33035 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32053 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26265 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5815 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33958 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24589 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27720 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29856 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14915 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36816 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18297 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26935 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23674 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9795 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20980 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35107 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22667 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21752 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18520 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12319 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23466 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31646 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28149 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19084 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34802 | 146 | tools | 0480-tools-1.js |
| revShells | 17776 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18040 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5111 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15619 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12489 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1921 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2916 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1742 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11537 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1928 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2421 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28330 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8910 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2883 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28443 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31925 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1925 | 58 | 2 | keepLine, releaseKept |
| histSel | 1902 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1930 | 8 | 2 | liveCell, liveCellOff |
| page | 2212 | 8 | 2 | setPage, settingsChanged |
| sugData | 13657 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1904 | 5 | 2 | memAdd, memOp |
| backupTip | 39016 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1902 | 4 | 2 | closeNews, showNews |
| fromBand | 1931 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5737 | 4 | 2 | commit, commitWork |
| stopping | 5737 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39081 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1902 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1930 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2001 | 2 | 2 | autoFold, foldKeys |
| refitT | 895 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 979 | 1 | 2 | openSettings, saveSettings |
| livePending | 1929 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3650 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5737 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12978 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13657 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37710 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38324 | 1 | 2 | fileSaved, saveText |
| S | 944 | 81 | 1 | openSettings |
| NF | 1011 | 46 | 1 | applyNumFmt |
| commaMode | 1011 | 30 | 1 | applyNumFmt |
| engineReady | 3650 | 12 | 1 | startEngine |
| ansNos | 1760 | 10 | 1 | setAnsNos |
| PRO | 1300 | 6 | 1 | proChanged |
| dualKeys | 2421 | 6 | 1 | applyDualKeys |
| keysFolded | 2465 | 6 | 1 | foldKeys |
| rpnKeys | 2376 | 5 | 1 | buildKeypad |
| histTouching | 1944 | 4 | 1 | histTouchEnd |
| digitsSeen | 29272 | 4 | 1 | digitsMark |
| histReveal | 1934 | 3 | 1 | revealHistLine |
| pinch | 2061 | 3 | 1 | bindPinch |
| engineName | 37222 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1929 | 2 | 1 | showPreview |
| progEl | 2593 | 2 | 1 | progBand |
| rpnEl | 2793 | 2 | 1 | rpnPaint |
| previewTimer | 3650 | 2 | 1 | exprChanged |
| busyTimer | 5737 | 2 | 1 | commitWork |
| flashTimer | 6108 | 2 | 1 | flashRecorded |
| iRad | 16030 | 2 | 1 | computeCurveSolid |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 341 | 1 | — | 0020-helpers.js |
| trf | 345 | 1 | — | 0020-helpers.js |
| vibrate | 350 | 1 | — | 0020-helpers.js |
| toast | 355 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 384 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 389 | 7 | toastTimer | 0020-helpers.js |
| copyText | 398 | 4 | — | 0020-helpers.js |
| openUrl | 402 | 4 | — | 0020-helpers.js |
| manualLang | 416 | 1 | — | 0020-helpers.js |
| manualUrl | 417 | 1 | — | 0020-helpers.js |
| manualPdf | 418 | 1 | — | 0020-helpers.js |
| loadManual | 419 | 11 | — | 0020-helpers.js |
| openManualWeb | 431 | 4 | — | 0020-helpers.js |
| openManual | 436 | 13 | — | 0020-helpers.js |
| toolNorm | 451 | 1 | — | 0020-helpers.js |
| renderManual | 452 | 35 | — | 0020-helpers.js |
| manualGo | 487 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| pass | 545 | 1 | — | 0030-bridge.js |
| setAnsFromPage | 597 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 873 | 1 | — | 0040-settings.js |
| clampText | 874 | 1 | — | 0040-settings.js |
| textFactor | 875 | 1 | — | 0040-settings.js |
| textScale | 876 | 1 | — | 0040-settings.js |
| histScale | 877 | 1 | — | 0040-settings.js |
| wrapMode | 885 | 1 | — | 0040-settings.js |
| wrapChars | 886 | 1 | — | 0040-settings.js |
| applyWrap | 887 | 5 | — | 0040-settings.js |
| applyTextSize | 896 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 912 | 5 | refitT | 0040-settings.js |
| setTextFactor | 919 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 993 | 4 | — | 0050-number-format.js |
| localeFormat | 1000 | 11 | — | 0050-number-format.js |
| groupLike | 1018 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1033 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1073 | 14 | — | 0050-number-format.js |
| isDigit | 1087 | 1 | — | 0050-number-format.js |
| dotInComma | 1089 | 1 | — | 0050-number-format.js |
| ungroupDots | 1095 | 5 | — | 0050-number-format.js |
| unApart | 1103 | 1 | — | 0050-number-format.js |
| toInternal | 1104 | 12 | — | 0050-number-format.js |
| basedPoint | 1117 | 1 | — | 0050-number-format.js |
| toDisplay | 1122 | 1 | — | 0050-number-format.js |
| answerDisplay | 1124 | 1 | — | 0050-number-format.js |
| withSigns | 1125 | 7 | — | 0050-number-format.js |
| displayed | 1132 | 8 | — | 0050-number-format.js |
| mathSource | 1157 | 13 | — | 0050-number-format.js |
| commaMath | 1171 | 17 | — | 0050-number-format.js |
| decSign | 1189 | 1 | — | 0050-number-format.js |
| digitSpaces | 1201 | 27 | — | 0050-number-format.js |
| groupedRun | 1231 | 11 | — | 0050-number-format.js |
| barsProblem | 1245 | 5 | — | 0050-number-format.js |
| formatProblem | 1251 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1301 | 8 | — | 0060-pro.js |
| proOffered | 1309 | 1 | — | 0060-pro.js |
| hasPro | 1310 | 1 | — | 0060-pro.js |
| proGate | 1381 | 6 | — | 0060-pro.js |
| maxPrecision | 1387 | 1 | — | 0060-pro.js |
| try3dLeft | 1397 | 4 | — | 0060-pro.js |
| can3d | 1401 | 1 | — | 0060-pro.js |
| may3d | 1403 | 1 | — | 0060-pro.js |
| open3dOk | 1405 | 6 | — | 0060-pro.js |
| startTry3d | 1411 | 6 | — | 0060-pro.js |
| endTry3d | 1418 | 7 | — | 0060-pro.js |
| showTry3d | 1425 | 1 | — | 0060-pro.js |
| trycadLeft | 1430 | 1 | — | 0060-pro.js |
| trycadMark | 1434 | 1 | — | 0060-pro.js |
| trycadWasOn | 1435 | 1 | — | 0060-pro.js |
| cadOk | 1436 | 12 | — | 0060-pro.js |
| endTrycad | 1448 | 6 | — | 0060-pro.js |
| left3d | 1456 | 6 | — | 0060-pro.js |
| reviewApi | 1486 | 4 | — | 0060-pro.js |
| reviewRec | 1490 | 1 | — | 0060-pro.js |
| installTime | 1498 | 6 | — | 0060-pro.js |
| reviewWhy | 1505 | 22 | — | 0060-pro.js |
| reviewMoment | 1528 | 6 | — | 0060-pro.js |
| askReview | 1534 | 6 | — | 0060-pro.js |
| reviewNote | 1540 | 1 | — | 0060-pro.js |
| noteUse | 1546 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1551 | 9 | — | 0060-pro.js |
| reviewDone | 1561 | 7 | — | 0060-pro.js |
| decimalsOnly | 1575 | 1 | — | 0060-pro.js |
| withFraction | 1577 | 1 | — | 0060-pro.js |
| optsFor | 1578 | 4 | — | 0060-pro.js |
| addNotes | 1585 | 4 | — | 0060-pro.js |
| exactBeside | 1592 | 4 | — | 0060-pro.js |
| plainerForms | 1596 | 19 | — | 0060-pro.js |
| engineOpts | 1615 | 7 | — | 0060-pro.js |
| timeLimit | 1647 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1665 | 14 | — | 0070-history.js |
| histLineCheck | 1707 | 16 | — | 0070-history.js |
| validAnsNo | 1723 | 1 | — | 0070-history.js |
| histNoOf | 1741 | 1 | — | 0070-history.js |
| numberLines | 1744 | 6 | histNo | 0070-history.js |
| ansSkip | 1759 | 1 | — | 0070-history.js |
| setAnsNos | 1768 | 4 | ansNos | 0070-history.js |
| ansOf | 1774 | 13 | — | 0070-history.js |
| ansFollowHistory | 1789 | 9 | — | 0070-history.js |
| ansOfNow | 1799 | 7 | — | 0070-history.js |
| keepAsAns | 1808 | 15 | — | 0070-history.js |
| ansAgain | 1823 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1846 | 6 | — | 0070-history.js |
| ansNowAt | 1853 | 6 | — | 0070-history.js |
| toAsk | 1874 | 1 | — | 0070-history.js |
| askUses | 1875 | 16 | — | 0070-history.js |
| saveHistoryNow | 1892 | 1 | — | 0070-history.js |
| trimHistory | 1895 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1955 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1961 | 1 | — | 0080-elements-1.js |
| histUser | 1962 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1963 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1989 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2004 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2015 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2037 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2043 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2062 | 1 | — | 0080-elements-1.js |
| pinchApply | 2065 | 9 | — | 0080-elements-1.js |
| freezeLong | 2078 | 9 | — | 0080-elements-1.js |
| thawLong | 2087 | 1 | — | 0080-elements-1.js |
| bindPinch | 2088 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2198 | 1 | — | 0080-elements-1.js |
| makeKey | 2237 | 46 | — | 0080-elements-1.js |
| bindPress | 2286 | 25 | — | 0080-elements-1.js |
| openVarPop | 2314 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2326 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2332 | 1 | — | 0080-elements-1.js |
| symPage | 2336 | 23 | — | 0080-elements-1.js |
| symFields | 2360 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2377 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2423 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2446 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2447 | 12 | — | 0080-elements-1.js |
| foldKeys | 2466 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2482 | 35 | — | 0080-elements-1.js |
| setPage | 2517 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2530 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2543 | 9 | — | 0080-elements-1.js |
| progOn | 2563 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2564 | 4 | — | 0080-elements-1.js |
| progType | 2569 | 7 | — | 0080-elements-1.js |
| progInt | 2577 | 5 | — | 0080-elements-1.js |
| progParts | 2582 | 11 | — | 0080-elements-1.js |
| progBand | 2594 | 10 | progEl | 0080-elements-1.js |
| progSave | 2604 | 1 | — | 0080-elements-1.js |
| rpnClean | 2620 | 10 | — | 0080-elements-1.js |
| rpnItem | 2631 | 8 | — | 0080-elements-1.js |
| rpnLine | 2640 | 1 | — | 0080-elements-1.js |
| rpnFill | 2642 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2649 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2656 | 1 | — | 0080-elements-1.js |
| rpnSave | 2658 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2659 | 1 | — | 0080-elements-1.js |
| rpnKey | 2663 | 7 | — | 0080-elements-1.js |
| rpnArg | 2673 | 14 | — | 0080-elements-1.js |
| rpnWork | 2690 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2700 | 1 | — | 0080-elements-1.js |
| rpnTake | 2701 | 16 | — | 0080-elements-1.js |
| rpnOp | 2717 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2742 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2753 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2764 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2770 | 7 | — | 0080-elements-1.js |
| rpnShown | 2781 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2794 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2823 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2826 | 6 | — | 0080-elements-1.js |
| progRefresh | 2833 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2838 | 37 | — | 0080-elements-1.js |
| offerUndo | 2884 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2889 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2907 | 6 | — | 0080-elements-1.js |
| nfOpts | 2917 | 1 | — | 0080-elements-1.js |
| tgt | 2921 | 1 | — | 0080-elements-1.js |
| boxed | 2921 | 1 | — | 0080-elements-1.js |
| targetChanged | 2924 | 1 | — | 0080-elements-1.js |
| boxSelected | 2926 | 1 | — | 0080-elements-1.js |
| stepOver | 2928 | 1 | — | 0080-elements-1.js |
| insert | 2929 | 34 | — | 0080-elements-1.js |
| naturalKey | 2968 | 17 | — | 0080-elements-1.js |
| naturalMove | 2987 | 11 | — | 0080-elements-1.js |
| mlOn | 3006 | 1 | — | 0080-elements-1.js |
| mlSetup | 3017 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3048 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3050 | 1 | — | 0080-elements-1.js |
| mlFromField | 3054 | 22 | — | 0080-elements-1.js |
| mlPlain | 3076 | 5 | — | 0080-elements-1.js |
| mlChanged | 3083 | 9 | — | 0080-elements-1.js |
| mlText | 3092 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3093 | 2 | — | 0080-elements-1.js |
| mlWords | 3096 | 5 | — | 0080-elements-1.js |
| mlInsert | 3102 | 14 | — | 0080-elements-1.js |
| mlAction | 3117 | 8 | — | 0080-elements-1.js |
| action | 3125 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3215 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3334 | 14 | — | 0080-elements-1.js |
| autosize | 3348 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3370 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3377 | 15 | — | 0080-elements-1.js |
| revealX | 3392 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3415 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3450 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3451 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3487 | 1 | — | 0086-key-modes.js |
| kmParen | 3489 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3495 | 5 | — | 0086-key-modes.js |
| kmBuild | 3500 | 12 | — | 0086-key-modes.js |
| firstModes | 3513 | 5 | — | 0086-key-modes.js |
| kmTitle | 3518 | 1 | — | 0086-key-modes.js |
| kmChoose | 3519 | 5 | — | 0086-key-modes.js |
| kmSet | 3524 | 4 | — | 0086-key-modes.js |
| kmSync | 3529 | 23 | — | 0086-key-modes.js |
| kmLeave | 3553 | 1 | — | 0086-key-modes.js |
| focusExpr | 3554 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3568 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3587 | 9 | — | 0090-elements-2.js |
| givenExpr | 3603 | 37 | — | 0090-elements-2.js |
| normalizeField | 3640 | 7 | — | 0090-elements-2.js |
| noteField | 3657 | 9 | — | 0090-elements-2.js |
| stepField | 3666 | 13 | — | 0090-elements-2.js |
| syncTyping | 3681 | 1 | — | 0090-elements-2.js |
| exprChanged | 3682 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3703 | 1 | — | 0090-elements-2.js |
| asRead | 3704 | 1 | — | 0090-elements-2.js |
| treeProblem | 3706 | 26 | — | 0090-elements-2.js |
| isOpen | 3733 | 1 | — | 0090-elements-2.js |
| updateMathView | 3737 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3770 | 9 | — | 0090-elements-2.js |
| mathMarks | 3782 | 9 | — | 0090-elements-2.js |
| naturalSource | 3797 | 8 | — | 0090-elements-2.js |
| revealAt | 3805 | 10 | — | 0090-elements-2.js |
| revealIn | 3816 | 5 | — | 0090-elements-2.js |
| inputNotes | 3867 | 72 | — | 0090-elements-2.js |
| withNotes | 3941 | 10 | — | 0090-elements-2.js |
| previewFor | 3953 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3978 | 9 | — | 0090-elements-2.js |
| previewRefs | 3990 | 9 | — | 0090-elements-2.js |
| stopPreview | 4001 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4002 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4041 | 17 | — | 0090-elements-2.js |
| resultOf | 4060 | 1 | — | 0090-elements-2.js |
| shownText | 4061 | 6 | — | 0090-elements-2.js |
| displayResult | 4067 | 7 | — | 0090-elements-2.js |
| typedAgain | 4078 | 5 | — | 0090-elements-2.js |
| copyResultText | 4083 | 5 | — | 0090-elements-2.js |
| latexOf | 4091 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4125 | 20 | — | 0090-elements-2.js |
| ungroupText | 4147 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4153 | 4 | — | 0090-elements-2.js |
| resultText | 4157 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4168 | 40 | — | 0090-elements-2.js |
| supText | 4221 | 1 | — | 0090-elements-2.js |
| topApprox | 4223 | 13 | — | 0090-elements-2.js |
| answerWords | 4239 | 6 | — | 0090-elements-2.js |
| resultLines | 4246 | 7 | — | 0090-elements-2.js |
| hasUnits | 4254 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4262 | 7 | — | 0090-elements-2.js |
| numberNodes | 4272 | 41 | — | 0090-elements-2.js |
| plainInto | 4314 | 14 | — | 0090-elements-2.js |
| groupText | 4334 | 14 | — | 0090-elements-2.js |
| mathWords | 4352 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4416 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4447 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4484 | 7 | — | 0090-elements-2.js |
| showResult | 4491 | 20 | — | 0090-elements-2.js |
| showReply | 4511 | 1 | — | 0090-elements-2.js |
| fitLines | 4514 | 34 | — | 0090-elements-2.js |
| isMathWord | 4551 | 1 | — | 0090-elements-2.js |
| mathResult | 4554 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4768 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4769 | 6 | — | 0090-elements-2.js |
| argName | 4855 | 8 | — | 0090-elements-2.js |
| argNames | 4863 | 1 | — | 0090-elements-2.js |
| kindText | 4864 | 7 | — | 0090-elements-2.js |
| localMessage | 4873 | 16 | — | 0090-elements-2.js |
| sayable | 4897 | 1 | — | 0090-elements-2.js |
| POLE | 4898 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4899 | 1 | — | 0090-elements-2.js |
| typedCall | 4901 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4905 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4916 | 1 | — | 0100-giac-1.js |
| casKind | 4920 | 4 | — | 0100-giac-1.js |
| lateReply | 4924 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4926 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4939 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4940 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4950 | 7 | — | 0100-giac-1.js |
| casHint | 4958 | 13 | — | 0100-giac-1.js |
| casLoad | 4974 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4978 | 9 | — | 0100-giac-1.js |
| casFailText | 4989 | 1 | — | 0100-giac-1.js |
| casPlain | 4996 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4997 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5002 | 6 | — | 0100-giac-1.js |
| casChecks | 5011 | 1 | — | 0100-giac-1.js |
| casSame | 5012 | 1 | — | 0100-giac-1.js |
| casClose | 5012 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5013 | 1 | — | 0100-giac-1.js |
| casCheck | 5013 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5020 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5050 | 21 | — | 0100-giac-1.js |
| casAngled | 5076 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5082 | 16 | — | 0100-giac-1.js |
| casSigned | 5101 | 9 | — | 0100-giac-1.js |
| casTry | 5111 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5259 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5282 | 65 | — | 0100-giac-1.js |
| whyNone | 5348 | 6 | — | 0100-giac-1.js |
| topArgs | 5355 | 10 | — | 0100-giac-1.js |
| orderNote | 5367 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5370 | 1 | — | 0100-giac-1.js |
| engineForm | 5371 | 1 | — | 0100-giac-1.js |
| exactAgain | 5382 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5393 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5431 | 15 | — | 0100-giac-1.js |
| quantityName | 5446 | 1 | — | 0100-giac-1.js |
| dimText | 5448 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5460 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5470 | 11 | — | 0100-giac-1.js |
| targetOf | 5482 | 19 | — | 0100-giac-1.js |
| dimSum | 5502 | 1 | — | 0100-giac-1.js |
| powersOf | 5503 | 1 | — | 0100-giac-1.js |
| sourceOf | 5505 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5524 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5525 | 1 | — | 0100-giac-1.js |
| otherKind | 5526 | 1 | — | 0100-giac-1.js |
| nearKind | 5529 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5587 | 25 | — | 0100-giac-1.js |
| showPreview | 5620 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5632 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5633 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5634 | 39 | — | 0100-giac-1.js |
| inchHint | 5676 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5690 | 1 | — | 0100-giac-1.js |
| symbolNote | 5693 | 21 | — | 0100-giac-1.js |
| inNote | 5715 | 4 | — | 0100-giac-1.js |
| inchNote | 5719 | 10 | — | 0100-giac-1.js |
| cutMessage | 5730 | 6 | — | 0100-giac-1.js |
| fieldEnd | 5752 | 1 | — | 0100-giac-1.js |
| fieldStep | 5753 | 1 | — | 0100-giac-1.js |
| later | 5754 | 1 | — | 0100-giac-1.js |
| waits | 5755 | 1 | — | 0100-giac-1.js |
| commit | 5776 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5795 | 5 | — | 0100-giac-1.js |
| unanswered | 5802 | 7 | — | 0100-giac-1.js |
| exactCame | 5812 | 3 | — | 0100-giac-1.js |
| commitWork | 5815 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6100 | 1 | — | 0100-giac-1.js |
| keptStale | 6101 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6105 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6109 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6119 | 12 | — | 0100-giac-1.js |
| keepLine | 6131 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6172 | 20 | — | 0100-giac-1.js |
| releaseKept | 6194 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6226 | 1 | — | 0100-giac-1.js |
| keptCut | 6233 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6284 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6309 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6342 | 16 | — | 0100-giac-1.js |
| definitionKept | 6360 | 23 | — | 0100-giac-1.js |
| definitionMade | 6383 | 11 | — | 0100-giac-1.js |
| setInput | 6394 | 12 | — | 0100-giac-1.js |
| hasAns | 6412 | 1 | — | 0110-giac-2.js |
| ansResolved | 6413 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6434 | 7 | — | 0110-giac-2.js |
| announce | 6466 | 7 | — | 0110-giac-2.js |
| formBoxes | 6499 | 1 | — | 0110-giac-2.js |
| cfRow | 6501 | 1 | — | 0110-giac-2.js |
| cfCol | 6502 | 1 | — | 0110-giac-2.js |
| cfOp | 6503 | 1 | — | 0110-giac-2.js |
| cfBig | 6504 | 1 | — | 0110-giac-2.js |
| cfT | 6505 | 1 | — | 0110-giac-2.js |
| cfLbl | 6506 | 1 | — | 0110-giac-2.js |
| textWidth | 6606 | 1 | — | 0110-giac-2.js |
| cfTeX | 6608 | 1 | — | 0110-giac-2.js |
| renderTeX | 6609 | 4 | — | 0110-giac-2.js |
| scanBox | 6617 | 11 | — | 0110-giac-2.js |
| boxText | 6629 | 5 | — | 0110-giac-2.js |
| asUnknown | 6637 | 5 | — | 0110-giac-2.js |
| formUnknown | 6645 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6647 | 9 | — | 0110-giac-2.js |
| formVar | 6657 | 5 | — | 0110-giac-2.js |
| formValue | 6662 | 10 | — | 0110-giac-2.js |
| eqNames | 6673 | 4 | — | 0110-giac-2.js |
| countEq | 6677 | 1 | — | 0110-giac-2.js |
| formProblems | 6679 | 36 | — | 0110-giac-2.js |
| formMissing | 6716 | 9 | — | 0110-giac-2.js |
| openForm | 6726 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6849 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6911 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6935 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6985 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6989 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7024 | 7 | — | 0110-giac-2.js |
| showCellPos | 7031 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7036 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7065 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7075 | 1 | — | 0110-giac-2.js |
| buildEquations | 7076 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7110 | 2 | — | 0110-giac-2.js |
| removeEquation | 7112 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7123 | 6 | — | 0110-giac-2.js |
| eqSide | 7130 | 5 | — | 0110-giac-2.js |
| solveExpr | 7135 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7149 | 4 | — | 0110-giac-2.js |
| closeForm | 7153 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7165 | 4 | — | 0110-giac-2.js |
| focusBox | 7172 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7181 | 11 | — | 0110-giac-2.js |
| formEnter | 7195 | 17 | — | 0110-giac-2.js |
| formChanged | 7212 | 68 | — | 0110-giac-2.js |
| revealResult | 7284 | 14 | — | 0110-giac-2.js |
| formInsert | 7299 | 17 | — | 0110-giac-2.js |
| formCalculate | 7316 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7349 | 8 | — | 0110-giac-2.js |
| formRestore | 7357 | 8 | — | 0110-giac-2.js |
| formRemember | 7366 | 19 | — | 0110-giac-2.js |
| keepDraft | 7388 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7393 | 5 | — | 0110-giac-2.js |
| formStep | 7399 | 14 | — | 0110-giac-2.js |
| formClear | 7413 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7424 | 23 | — | 0110-giac-2.js |
| matrixCells | 7448 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7458 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7471 | 8 | — | 0110-giac-2.js |
| tableIn | 7488 | 18 | — | 0110-giac-2.js |
| splitRow | 7506 | 1 | — | 0110-giac-2.js |
| pasteValue | 7522 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7530 | 10 | — | 0110-giac-2.js |
| pastedValues | 7541 | 7 | — | 0110-giac-2.js |
| pastedCells | 7549 | 8 | — | 0110-giac-2.js |
| pasteText | 7559 | 6 | — | 0110-giac-2.js |
| clipApi | 7568 | 1 | — | 0110-giac-2.js |
| clipShow | 7571 | 4 | — | 0110-giac-2.js |
| clipLook | 7575 | 8 | — | 0110-giac-2.js |
| clipPaste | 7583 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7596 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7665 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7674 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7703 | 27 | — | 0110-giac-2.js |
| parseBlock | 7731 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7745 | 21 | — | 0110-giac-2.js |
| formPaste | 7766 | 28 | — | 0110-giac-2.js |
| splitTop | 7796 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7807 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7850 | 9 | — | 0110-giac-2.js |
| hasX | 7865 | 1 | — | 0110-giac-2.js |
| r6 | 7866 | 1 | — | 0110-giac-2.js |
| eqVars | 7867 | 4 | — | 0110-giac-2.js |
| formGraphable | 7871 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7891 | 12 | — | 0110-giac-2.js |
| around | 7903 | 1 | — | 0110-giac-2.js |
| pairText | 7905 | 1 | — | 0110-giac-2.js |
| formGraph | 7906 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7990 | 11 | — | 0120-giac-3.js |
| plotSystem | 8002 | 15 | — | 0120-giac-3.js |
| matrixRows | 8028 | 15 | — | 0120-giac-3.js |
| graphRoute | 8043 | 39 | — | 0120-giac-3.js |
| graphOf | 8082 | 23 | — | 0120-giac-3.js |
| graphLabel | 8106 | 2 | — | 0120-giac-3.js |
| plottable | 8113 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8122 | 1 | — | 0120-giac-3.js |
| beforeClose | 8124 | 4 | — | 0120-giac-3.js |
| selectBox | 8130 | 17 | — | 0120-giac-3.js |
| firstPart | 8149 | 1 | — | 0120-giac-3.js |
| referenceParts | 8163 | 1 | — | 0120-giac-3.js |
| referenceText | 8164 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8165 | 1 | — | 0120-giac-3.js |
| lineRefs | 8167 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8168 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8195 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8217 | 1 | — | 0120-giac-3.js |
| asValue | 8220 | 1 | — | 0120-giac-3.js |
| refsPut | 8222 | 23 | — | 0120-giac-3.js |
| putAns | 8251 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8262 | 1 | — | 0120-giac-3.js |
| isOwnName | 8273 | 1 | — | 0120-giac-3.js |
| ansApart | 8274 | 1 | — | 0120-giac-3.js |
| ansFixed | 8275 | 12 | — | 0120-giac-3.js |
| ansNot | 8287 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8301 | 1 | — | 0120-giac-3.js |
| hasConstant | 8334 | 4 | — | 0120-giac-3.js |
| rowValue | 8339 | 9 | — | 0120-giac-3.js |
| wrapValue | 8353 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8356 | 7 | — | 0120-giac-3.js |
| roundHowText | 8364 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8370 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8376 | 1 | — | 0120-giac-3.js |
| sureZeros | 8381 | 6 | — | 0120-giac-3.js |
| endsOf | 8388 | 4 | — | 0120-giac-3.js |
| farFrom | 8393 | 8 | — | 0120-giac-3.js |
| halfUlp | 8402 | 1 | — | 0120-giac-3.js |
| keptValue | 8410 | 11 | — | 0120-giac-3.js |
| applyUnc | 8423 | 1 | — | 0120-giac-3.js |
| settlePM | 8428 | 1 | — | 0120-giac-3.js |
| settleUnc | 8433 | 24 | — | 0120-giac-3.js |
| pmRight | 8474 | 1 | — | 0120-giac-3.js |
| lossKind | 8475 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8490 | 1 | — | 0120-giac-3.js |
| lossFound | 8494 | 18 | — | 0120-giac-3.js |
| settleLoss | 8514 | 35 | — | 0120-giac-3.js |
| lossPreview | 8551 | 6 | — | 0120-giac-3.js |
| decParts | 8559 | 1 | — | 0120-giac-3.js |
| sigDigits | 8561 | 1 | — | 0120-giac-3.js |
| roundSig | 8563 | 1 | — | 0120-giac-3.js |
| decAgree | 8565 | 1 | — | 0120-giac-3.js |
| curPrecision | 8567 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8571 | 1 | — | 0120-giac-3.js |
| ansBack | 8587 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8605 | 1 | — | 0120-giac-3.js |
| bigGet | 8611 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8614 | 1 | — | 0120-giac-3.js |
| bigTried | 8615 | 1 | — | 0120-giac-3.js |
| hpGet | 8616 | 1 | — | 0120-giac-3.js |
| selUnc | 8620 | 5 | — | 0120-giac-3.js |
| lineUsable | 8626 | 1 | — | 0120-giac-3.js |
| refApprox | 8628 | 7 | — | 0120-giac-3.js |
| refineRefs | 8639 | 36 | — | 0120-giac-3.js |
| askExact | 8685 | 8 | — | 0120-giac-3.js |
| askValue | 8693 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8709 | 23 | — | 0120-giac-3.js |
| knowSure | 8734 | 26 | — | 0120-giac-3.js |
| sureRefs | 8761 | 6 | — | 0120-giac-3.js |
| lineAgain | 8772 | 1 | — | 0120-giac-3.js |
| ungrouped | 8773 | 1 | — | 0120-giac-3.js |
| bigExact | 8774 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8815 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8827 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8833 | 4 | — | 0120-giac-3.js |
| insertResult | 8838 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8877 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8886 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8888 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8894 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8895 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8903 | 1 | — | 0120-giac-3.js |
| renderHistory | 8911 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8950 | 4 | — | 0120-giac-3.js |
| drawOlder | 8954 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8969 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8973 | 12 | — | 0120-giac-3.js |
| historyItem | 8986 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9049 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9075 | 16 | — | 0120-giac-3.js |
| oneItems | 9098 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9099 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9100 | 11 | — | 0120-giac-3.js |
| oneLines | 9111 | 14 | — | 0120-giac-3.js |
| edgeFade | 9127 | 6 | — | 0120-giac-3.js |
| fadeSel | 9137 | 1 | — | 0120-giac-3.js |
| fadesIn | 9138 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9151 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9163 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9194 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9246 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9247 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9255 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9290 | 1 | — | 0120-giac-3.js |
| historyMenu | 9291 | 93 | — | 0120-giac-3.js |
| functionOfX | 9387 | 8 | — | 0120-giac-3.js |
| outerParens | 9396 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9415 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9474 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9484 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9494 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9507 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9512 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9524 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9526 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9539 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9542 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9562 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9568 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9569 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9576 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9606 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9607 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9611 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9629 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9747 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9795 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9986 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10048 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10083 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10104 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11218 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11232 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11235 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11241 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11242 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11259 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11263 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11264 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11276 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11286 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11348 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11388 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11521 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11563 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11570 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11571 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11583 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11584 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11585 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11586 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11592 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11618 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11632 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11639 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11655 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11724 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11766 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11775 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11784 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11793 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11803 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11819 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11827 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11833 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11849 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11854 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11866 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11867 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11869 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11872 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11878 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11891 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11892 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11894 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11901 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11922 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11933 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11944 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11965 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11975 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11985 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11992 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12000 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12001 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12050 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12054 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12064 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12113 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12131 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12132 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12133 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12134 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12137 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12142 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12149 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12152 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12165 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12167 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12178 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12186 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12214 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12216 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12230 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12246 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12280 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12294 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12301 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12302 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12314 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12319 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12481 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12491 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12509 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12518 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12539 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12545 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12566 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12572 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12582 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12597 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12629 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12634 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12673 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12703 | 4 | — | 0150-a-line-of-the.js |
| layers | 12707 | 17 | — | 0150-a-line-of-the.js |
| panel | 12726 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12771 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12846 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12854 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12871 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12922 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12952 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12979 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12984 | 14 | — | 0160-examples.js |
| runStarter | 12998 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13008 | 1 | — | 0160-examples.js |
| useExample | 13150 | 4 | — | 0160-examples.js |
| openExamples | 13154 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13190 | 8 | — | 0170-catalogs.js |
| readCatalog | 13205 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13271 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13279 | 7 | — | 0170-catalogs.js |
| catName | 13327 | 1 | — | 0170-catalogs.js |
| openCatalog | 13497 | 67 | — | 0170-catalogs.js |
| localName | 13569 | 8 | — | 0170-catalogs.js |
| catalogRow | 13577 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13617 | 6 | — | 0170-catalogs.js |
| argSep | 13625 | 1 | — | 0170-catalogs.js |
| syntaxText | 13626 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13637 | 4 | — | 0170-catalogs.js |
| useItem | 13641 | 5 | — | 0170-catalogs.js |
| unitText | 13684 | 5 | — | 0170-catalogs.js |
| loadSugData | 13689 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13696 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13724 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13740 | 15 | — | 0170-catalogs.js |
| unitsIn | 13757 | 14 | — | 0170-catalogs.js |
| unitNote | 13771 | 1 | — | 0170-catalogs.js |
| conversionChips | 13809 | 13 | — | 0170-catalogs.js |
| nameChips | 13824 | 40 | — | 0170-catalogs.js |
| unitCategory | 13865 | 4 | — | 0170-catalogs.js |
| showSuggest | 13869 | 11 | — | 0170-catalogs.js |
| applySuggest | 13881 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13908 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13950 | 62 | — | 0170-catalogs.js |
| argContext | 14018 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14036 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14073 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14105 | 1 | — | 0180-plot.js |
| topParts | 14107 | 12 | — | 0180-plot.js |
| topEquals | 14120 | 9 | — | 0180-plot.js |
| polarText | 14130 | 1 | — | 0180-plot.js |
| lineItems | 14132 | 28 | — | 0180-plot.js |
| equal2dKey | 14164 | 1 | — | 0180-plot.js |
| equal2dFor | 14165 | 9 | — | 0180-plot.js |
| plotItems | 14174 | 7 | — | 0180-plot.js |
| itemDefines | 14184 | 1 | — | 0180-plot.js |
| boxKind | 14199 | 1 | — | 0180-plot.js |
| tRange | 14201 | 1 | — | 0180-plot.js |
| sampleCurve | 14203 | 28 | — | 0180-plot.js |
| marchCells | 14233 | 48 | — | 0180-plot.js |
| gridAxis | 14281 | 1 | — | 0180-plot.js |
| computeImplicit | 14283 | 50 | — | 0180-plot.js |
| implicitWindow | 14334 | 8 | — | 0180-plot.js |
| shownExpr | 14345 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14357 | 1 | — | 0190-sliders.js |
| fkLetters | 14360 | 4 | — | 0190-sliders.js |
| sliderLetters | 14364 | 10 | — | 0190-sliders.js |
| withSliders | 14375 | 4 | — | 0190-sliders.js |
| sliderOf | 14382 | 9 | — | 0190-sliders.js |
| sliderSet | 14391 | 5 | — | 0190-sliders.js |
| sliderValues | 14396 | 5 | — | 0190-sliders.js |
| sliderShown | 14401 | 1 | — | 0190-sliders.js |
| sliderBox | 14404 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14532 | 22 | — | 0190-sliders.js |
| sliderGif | 14556 | 39 | — | 0190-sliders.js |
| frameWithBand | 14596 | 12 | — | 0190-sliders.js |
| closedCurve | 14610 | 6 | — | 0190-sliders.js |
| selfCrossings | 14622 | 35 | — | 0190-sliders.js |
| crossesItself | 14657 | 40 | — | 0190-sliders.js |
| polarCover | 14706 | 42 | — | 0190-sliders.js |
| overlapShare | 14748 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14788 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14819 | 1 | — | 0190-sliders.js |
| curveValue | 14820 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14841 | 23 | — | 0190-sliders.js |
| computeCurves | 14864 | 12 | — | 0190-sliders.js |
| curvesBox | 14877 | 8 | — | 0190-sliders.js |
| drawCurves | 14885 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14905 | 10 | — | 0190-sliders.js |
| openPlot | 14915 | 213 | — | 0190-sliders.js |
| openPlotWith | 15136 | 30 | — | 0190-sliders.js |
| askEngine | 15171 | 4 | — | 0190-sliders.js |
| askNumber | 15180 | 4 | — | 0190-sliders.js |
| askText | 15186 | 1 | — | 0190-sliders.js |
| withoutC | 15190 | 8 | — | 0190-sliders.js |
| applyPending | 15199 | 45 | — | 0190-sliders.js |
| compute | 15244 | 98 | — | 0190-sliders.js |
| autoView | 15342 | 50 | — | 0190-sliders.js |
| ctlRoom | 15393 | 4 | — | 0190-sliders.js |
| withoutRoom | 15398 | 5 | — | 0190-sliders.js |
| gifRoom | 15404 | 5 | — | 0190-sliders.js |
| niceStep | 15409 | 6 | — | 0190-sliders.js |
| fmt | 15416 | 7 | — | 0190-sliders.js |
| gridValues | 15425 | 8 | — | 0190-sliders.js |
| viewOk | 15434 | 4 | — | 0190-sliders.js |
| draw | 15438 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15549 | 27 | — | 0190-sliders.js |
| shortValue | 15578 | 10 | — | 0190-sliders.js |
| zoom | 15588 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15619 | 134 | — | 0190-sliders.js |
| showPoint | 15753 | 22 | — | 0190-sliders.js |
| setItems | 15776 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15808 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15856 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15857 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15862 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15878 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15882 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15883 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15898 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15927 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15941 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15966 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16028 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16033 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16034 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16036 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16040 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16052 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16066 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16072 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16081 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16107 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16125 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16149 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16161 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16170 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16173 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16175 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16183 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16203 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16226 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16234 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16236 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16250 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16276 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16278 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16284 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16306 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16308 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16328 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16351 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16357 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16364 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16386 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16417 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16423 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16433 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16465 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16485 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16487 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16497 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16515 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16523 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16530 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16547 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16559 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16572 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16574 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16579 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16585 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16586 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16588 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16589 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16596 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16606 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16614 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16666 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16687 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16692 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16700 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16715 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16747 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16816 | 65 | — | 0230-area.js |
| syncAreaBox | 16882 | 8 | — | 0230-area.js |
| setAreaOpen | 16892 | 11 | — | 0230-area.js |
| revToggled | 16905 | 11 | — | 0230-area.js |
| revFailed | 16924 | 6 | — | 0230-area.js |
| revLit | 16930 | 1 | — | 0230-area.js |
| revTo3d | 16931 | 25 | — | 0230-area.js |
| revHint | 16958 | 13 | — | 0230-area.js |
| revReady | 16973 | 7 | — | 0230-area.js |
| buildShapes | 16984 | 27 | — | 0230-area.js |
| buildShapes2d | 17011 | 1 | — | 0230-area.js |
| drawShape2d | 17014 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17026 | 23 | — | 0230-area.js |
| areaG | 17049 | 1 | — | 0230-area.js |
| areaTyped | 17053 | 1 | — | 0230-area.js |
| areaPairChanged | 17054 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17126 | 16 | — | 0230-area.js |
| findCrossings | 17146 | 44 | — | 0230-area.js |
| crossingsOver | 17193 | 12 | — | 0230-area.js |
| short | 17206 | 1 | — | 0230-area.js |
| splitRoots | 17208 | 8 | — | 0230-area.js |
| computeArea | 17219 | 12 | — | 0230-area.js |
| areaNotDrawn | 17232 | 10 | — | 0230-area.js |
| areaKey | 17243 | 4 | — | 0230-area.js |
| showAreaMode | 17247 | 7 | — | 0230-area.js |
| setAreaMode | 17254 | 11 | — | 0230-area.js |
| revealArea | 17266 | 9 | — | 0230-area.js |
| computeAreaOnly | 17276 | 95 | — | 0230-area.js |
| seriesY | 17373 | 11 | — | 0230-area.js |
| drawArea | 17384 | 88 | — | 0230-area.js |
| fmtK | 17473 | 5 | — | 0230-area.js |
| revState | 17479 | 4 | — | 0230-area.js |
| revUndoable | 17483 | 12 | — | 0230-area.js |
| revRestore | 17495 | 7 | — | 0230-area.js |
| revOpen | 17503 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17522 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17523 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17525 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17530 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17542 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17545 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17558 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17573 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17622 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17629 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17636 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17647 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17670 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17691 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17705 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17715 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17719 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17774 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17776 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17922 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17949 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18040 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18186 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18218 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18231 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18247 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18248 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18250 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18262 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18275 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18282 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18286 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18297 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18503 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18520 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18686 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18704 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18707 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18731 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18751 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18758 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18783 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18796 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18862 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18975 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19010 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19023 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19053 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19075 | 1 | — | 0260-volume.js |
| shapeTo3d | 19077 | 7 | — | 0260-volume.js |
| buildVolume3d | 19084 | 146 | — | 0260-volume.js |
| volumeAuto | 19232 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19244 | 7 | — | 0260-volume.js |
| drawSphere | 19253 | 26 | — | 0260-volume.js |
| clearVolume | 19280 | 8 | — | 0260-volume.js |
| setVolumeShade | 19290 | 15 | — | 0260-volume.js |
| solidNow | 19313 | 7 | — | 0260-volume.js |
| showSolidValues | 19320 | 17 | — | 0260-volume.js |
| solidRefresh | 19338 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19343 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19350 | 30 | — | 0260-volume.js |
| volumeSetup | 19381 | 10 | — | 0260-volume.js |
| realRegion | 19401 | 10 | — | 0260-volume.js |
| findRealRegion | 19411 | 58 | — | 0260-volume.js |
| signChanges | 19470 | 9 | — | 0260-volume.js |
| polar | 19479 | 1 | — | 0260-volume.js |
| regionExpr | 19482 | 6 | — | 0260-volume.js |
| regionNumeric | 19490 | 10 | — | 0260-volume.js |
| regionDigits | 19501 | 1 | — | 0260-volume.js |
| regionExact | 19507 | 1 | — | 0260-volume.js |
| regionIntegral | 19510 | 8 | — | 0260-volume.js |
| aboutValue | 19519 | 1 | — | 0260-volume.js |
| computeVolume | 19522 | 32 | — | 0260-volume.js |
| encOffer | 19557 | 9 | — | 0260-volume.js |
| computeSurface | 19568 | 71 | — | 0260-volume.js |
| encD | 19662 | 1 | — | 0260-volume.js |
| encGrid | 19664 | 5 | — | 0260-volume.js |
| encParts | 19670 | 22 | — | 0260-volume.js |
| encEdge | 19694 | 14 | — | 0260-volume.js |
| nearSimples | 19709 | 12 | — | 0260-volume.js |
| nearSimple | 19721 | 1 | — | 0260-volume.js |
| shiftSq | 19723 | 1 | — | 0260-volume.js |
| encValues | 19725 | 1 | — | 0260-volume.js |
| encRound | 19727 | 39 | — | 0260-volume.js |
| encRect | 19768 | 33 | — | 0260-volume.js |
| encSum | 19803 | 28 | — | 0260-volume.js |
| encNumeric | 19833 | 6 | — | 0260-volume.js |
| encText | 19840 | 12 | — | 0260-volume.js |
| encExpr | 19854 | 13 | — | 0260-volume.js |
| encIntegral | 19869 | 20 | — | 0260-volume.js |
| encRegion | 19892 | 34 | — | 0260-volume.js |
| computeEnclosed | 19927 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20017 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20018 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20031 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20043 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20064 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20066 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20166 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20239 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20256 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20256 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20258 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20266 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20281 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20289 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20295 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20330 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20340 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20352 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20436 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20442 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20451 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20530 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20532 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20541 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20566 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20597 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20663 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20683 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20696 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20707 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20708 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20714 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20772 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20773 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20773 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20774 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20775 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20776 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20777 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20814 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20828 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20829 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20835 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20859 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20868 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20903 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20910 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20913 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20920 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20938 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20945 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20973 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20979 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20980 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21170 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21183 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21233 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21241 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21257 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21291 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21309 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21310 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21317 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21323 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21335 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21340 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21355 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21374 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21395 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21445 | 10 | — | 0290-3d-plot-1.js |
| labText | 21456 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21459 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21460 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21471 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21486 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21491 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21510 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21525 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21554 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21556 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21558 | 1 | — | 0290-3d-plot-1.js |
| digits | 21560 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21570 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21574 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21581 | 29 | — | 0290-3d-plot-1.js |
| digText | 21611 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21620 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21622 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21624 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21628 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21640 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21720 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21729 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21745 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21752 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21925 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21952 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21981 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22002 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22014 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22027 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22040 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22098 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22101 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22130 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22208 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22239 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22280 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22325 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22332 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22338 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22347 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22352 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22358 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22359 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22360 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22364 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22365 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22366 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22374 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22426 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22450 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22507 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22537 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22570 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22594 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22601 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22660 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22667 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22878 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22897 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22940 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22943 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22944 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22946 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22950 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22956 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23071 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23120 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23140 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23275 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23288 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23345 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23466 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23631 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23674 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23875 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23896 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23898 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23909 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23928 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23959 | 1 | — | 0310-3d-plot-3.js |
| pp | 23961 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23964 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23971 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23981 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23988 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24026 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24066 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24074 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24081 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24111 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24113 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24120 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24137 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24151 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24226 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24341 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24411 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24440 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24493 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24518 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24577 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24589 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24841 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24845 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25632 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25645 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25666 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25697 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25917 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25918 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25920 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25929 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25930 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25932 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25935 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25936 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25942 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25953 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25954 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25967 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26000 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26014 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26034 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26057 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26081 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26101 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26118 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26123 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26129 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26143 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26144 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26161 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26187 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26201 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26225 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26238 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26265 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26809 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26815 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26819 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26820 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26821 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26827 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26846 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26904 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26908 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26914 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26922 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26935 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27140 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27197 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27200 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27203 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27204 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27205 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27231 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27238 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27250 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27259 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27279 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27302 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27308 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27312 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27331 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27369 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27413 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27447 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27449 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27450 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27456 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27458 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27470 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27483 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27495 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27506 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27525 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27538 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27560 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27567 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27579 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27584 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27629 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27657 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27672 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27720 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27968 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27993 | 14 | — | 0380-user-definitions.js |
| noteNames | 28008 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28027 | 8 | — | 0380-user-definitions.js |
| noArgument | 28036 | 1 | — | 0380-user-definitions.js |
| savedForm | 28038 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28043 | 30 | — | 0380-user-definitions.js |
| renameDef | 28077 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28088 | 5 | — | 0380-user-definitions.js |
| defsNow | 28126 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28132 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28148 | 1 | — | 0380-user-definitions.js |
| openDefs | 28149 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28304 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28312 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28331 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28359 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28369 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28370 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28379 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28390 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28400 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28444 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28465 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28477 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28490 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28503 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28504 | 28 | — | 0400-history-search-selection.js |
| selKey | 28537 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28538 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28562 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28587 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28595 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28624 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28631 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28645 | 15 | — | 0400-history-search-selection.js |
| selMore | 28660 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28733 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28738 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28750 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28751 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28767 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28776 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28806 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28820 | 7 | — | 0410-memory-keys.js |
| showMemory | 28827 | 11 | — | 0410-memory-keys.js |
| memOp | 28844 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28863 | 1 | — | 0410-memory-keys.js |
| memRecall | 28872 | 3 | — | 0410-memory-keys.js |
| memAdd | 28877 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28948 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28958 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28972 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28989 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 28994 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29011 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29021 | 5 | — | 0420-what-is-new.js |
| CARDS | 29028 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29037 | 5 | — | 0420-what-is-new.js |
| closeNews | 29044 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29045 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29089 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29112 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29113 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29116 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29127 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29129 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29157 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29163 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29171 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29176 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29185 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29235 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29237 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29253 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29263 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29273 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29281 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29283 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29304 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29326 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29344 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29353 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29370 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29373 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29379 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29388 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29398 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29409 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29434 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29438 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29445 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29466 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29467 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29481 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29487 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29493 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29508 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29612 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29619 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29647 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29653 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29662 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29669 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29676 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29682 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29687 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29692 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29693 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29694 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29703 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29708 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29719 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29726 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29750 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29753 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29770 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29801 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29811 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29816 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29819 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29822 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29826 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29837 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29856 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30078 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30095 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30097 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30105 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30109 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30116 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30125 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30132 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30139 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30162 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30163 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30167 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30179 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30193 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30255 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30288 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30375 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30388 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30425 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30427 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30429 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30432 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30439 | 1 | — | 0440-everyday-calculations.js |
| grown | 30442 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30444 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30523 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30525 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30564 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30571 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30573 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30574 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30576 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30576 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30578 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30580 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30583 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30587 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30587 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30589 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30590 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30591 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30593 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30595 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30608 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30612 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30613 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30617 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30676 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30686 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30696 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30794 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30868 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30917 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 30994 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31038 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31048 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31108 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31115 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31117 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31137 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31138 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31139 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31141 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31144 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31145 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31191 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31206 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31210 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31216 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31222 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31269 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31285 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31287 | 5 | — | 0460-statistics-1.js |
| statNum | 31293 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31308 | 5 | — | 0460-statistics-1.js |
| statVal | 31317 | 4 | — | 0460-statistics-1.js |
| statPlain | 31329 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31340 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31352 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31364 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31377 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31384 | 4 | — | 0460-statistics-1.js |
| statMedian | 31394 | 1 | — | 0460-statistics-1.js |
| statSum | 31398 | 5 | — | 0460-statistics-1.js |
| statOne | 31404 | 17 | — | 0460-statistics-1.js |
| allSame | 31424 | 1 | — | 0460-statistics-1.js |
| statLine | 31427 | 17 | — | 0460-statistics-1.js |
| statR2 | 31446 | 10 | — | 0460-statistics-1.js |
| statModels | 31457 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31574 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31588 | 1 | — | 0460-statistics-1.js |
| notePut | 31589 | 1 | — | 0460-statistics-1.js |
| noteSum | 31590 | 1 | — | 0460-statistics-1.js |
| cellPut | 31593 | 1 | — | 0460-statistics-1.js |
| cellSum | 31594 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31595 | 21 | — | 0460-statistics-1.js |
| slipKey | 31644 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31646 | 155 | — | 0460-statistics-1.js |
| importDecode | 31818 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31836 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31857 | 7 | — | 0460-statistics-1.js |
| importParse | 31865 | 33 | — | 0460-statistics-1.js |
| importFailText | 31898 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31912 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31927 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32003 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32027 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32033 | 2 | — | 0460-statistics-1.js |
| noteWord | 32037 | 1 | — | 0460-statistics-1.js |
| noteUses | 32039 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32053 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32743 | 9 | — | 0470-statistics-2.js |
| DISTS | 32753 | 7 | — | 0470-statistics-2.js |
| distCheck | 32762 | 7 | — | 0470-statistics-2.js |
| distPdf | 32770 | 14 | — | 0470-statistics-2.js |
| distMoments | 32805 | 7 | — | 0470-statistics-2.js |
| distRange | 32812 | 8 | — | 0470-statistics-2.js |
| distExpr | 32826 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32841 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32861 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32904 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32932 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32948 | 8 | — | 0470-statistics-2.js |
| tickNum | 32956 | 1 | — | 0470-statistics-2.js |
| binStep | 32960 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32971 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32973 | 1 | — | 0470-statistics-2.js |
| statsNow | 32979 | 1 | — | 0470-statistics-2.js |
| statsWith | 32986 | 7 | — | 0470-statistics-2.js |
| statOneDec | 32998 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33021 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33035 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33789 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33795 | 5 | — | 0470-statistics-2.js |
| unitKind | 33813 | 1 | — | 0470-statistics-2.js |
| convUnits | 33816 | 1 | — | 0470-statistics-2.js |
| unitShort | 33818 | 1 | — | 0470-statistics-2.js |
| unitName | 33820 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33822 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33823 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33825 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33827 | 4 | — | 0470-statistics-2.js |
| plainText | 33837 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33839 | 6 | — | 0470-statistics-2.js |
| currencySign | 33846 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33853 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33859 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33861 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33864 | 1 | — | 0470-statistics-2.js |
| unitParts | 33866 | 13 | — | 0470-statistics-2.js |
| unitWords | 33880 | 1 | — | 0470-statistics-2.js |
| unitFind | 33882 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33904 | 33 | — | 0470-statistics-2.js |
| openConverter | 33939 | 5 | — | 0470-statistics-2.js |
| convertPane | 33951 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33958 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34420 | 6 | — | 0480-tools-1.js |
| toolTexts | 34431 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34444 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34453 | 4 | — | 0480-tools-1.js |
| toolMoment | 34462 | 1 | — | 0480-tools-1.js |
| toolCopy | 34463 | 1 | — | 0480-tools-1.js |
| toolKeep | 34464 | 1 | — | 0480-tools-1.js |
| toolMemo | 34466 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34467 | 1 | — | 0480-tools-1.js |
| itApi | 34468 | 8 | — | 0480-tools-1.js |
| loadCAD | 34477 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34483 | 4 | — | 0480-tools-1.js |
| cadApi | 34487 | 12 | — | 0480-tools-1.js |
| openCAD | 34499 | 4 | — | 0480-tools-1.js |
| pickCad | 34505 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34530 | 8 | — | 0480-tools-1.js |
| cadArrived | 34538 | 26 | — | 0480-tools-1.js |
| loadAR | 34565 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34568 | 4 | — | 0480-tools-1.js |
| arApi | 34574 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34581 | 3 | — | 0480-tools-1.js |
| loadTech | 34587 | 4 | — | 0480-tools-1.js |
| jsonOf | 34591 | 1 | — | 0480-tools-1.js |
| techApi | 34592 | 23 | — | 0480-tools-1.js |
| openTech | 34615 | 3 | — | 0480-tools-1.js |
| openToolLine | 34619 | 1 | — | 0480-tools-1.js |
| itKindOf | 34624 | 17 | — | 0480-tools-1.js |
| itWork | 34641 | 4 | — | 0480-tools-1.js |
| itPreview | 34646 | 8 | — | 0480-tools-1.js |
| itCommit | 34655 | 13 | — | 0480-tools-1.js |
| updateItBand | 34671 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34687 | 3 | — | 0480-tools-1.js |
| useTool | 34690 | 11 | — | 0480-tools-1.js |
| toolRow | 34701 | 5 | — | 0480-tools-1.js |
| openTools | 34706 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34774 | 2 | — | 0480-tools-1.js |
| PV | 34777 | 23 | — | 0480-tools-1.js |
| PHYS | 34802 | 146 | — | 0480-tools-1.js |
| typedSig | 34950 | 8 | — | 0480-tools-1.js |
| sigRound | 34962 | 17 | — | 0480-tools-1.js |
| unitShow | 34980 | 1 | — | 0480-tools-1.js |
| supNum | 34981 | 1 | — | 0480-tools-1.js |
| unitDim | 34984 | 8 | — | 0480-tools-1.js |
| closedExpr | 34995 | 1 | — | 0480-tools-1.js |
| physValue | 34996 | 16 | — | 0480-tools-1.js |
| physParse | 35013 | 6 | — | 0480-tools-1.js |
| physAsk | 35032 | 1 | — | 0480-tools-1.js |
| physGate | 35034 | 21 | — | 0480-tools-1.js |
| physSolve | 35055 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35107 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35304 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35305 | 1 | — | 0480-tools-1.js |
| prRng | 35308 | 5 | — | 0480-tools-1.js |
| prGcd | 35313 | 1 | — | 0480-tools-1.js |
| prQ | 35314 | 1 | — | 0480-tools-1.js |
| prQtext | 35315 | 1 | — | 0480-tools-1.js |
| prPoly | 35318 | 9 | — | 0480-tools-1.js |
| prMake | 35328 | 75 | — | 0480-tools-1.js |
| prSteps | 35404 | 1 | — | 0480-tools-1.js |
| prAsk | 35405 | 6 | — | 0480-tools-1.js |
| prAnswer | 35412 | 8 | — | 0480-tools-1.js |
| prParts | 35421 | 7 | — | 0480-tools-1.js |
| prJudge | 35429 | 23 | — | 0480-tools-1.js |
| prHint | 35453 | 11 | — | 0480-tools-1.js |
| prRedo | 35464 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35465 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35466 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35470 | 2 | — | 0480-tools-1.js |
| prIsIT | 35472 | 1 | — | 0480-tools-1.js |
| prSub | 35473 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35474 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35475 | 76 | — | 0480-tools-1.js |
| prAskIT | 35551 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35577 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35589 | 18 | — | 0480-tools-1.js |
| prHintIT | 35608 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35636 | 32 | — | 0480-tools-1.js |
| itGoName | 35784 | 6 | — | 0490-tools-2.js |
| itGo | 35790 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35795 | 23 | — | 0490-tools-2.js |
| openITIndex | 35818 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35832 | 13 | — | 0490-tools-2.js |
| prPrint | 35845 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35855 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35965 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36049 | 1 | — | 0490-tools-2.js |
| cardOf | 36058 | 1 | — | 0490-tools-2.js |
| levelName | 36059 | 1 | — | 0490-tools-2.js |
| openLearn | 36060 | 31 | — | 0490-tools-2.js |
| cardGraph | 36092 | 37 | — | 0490-tools-2.js |
| cardExample | 36133 | 18 | — | 0490-tools-2.js |
| cardSection | 36151 | 1 | — | 0490-tools-2.js |
| symLearned | 36168 | 1 | — | 0490-tools-2.js |
| symDictInto | 36169 | 25 | — | 0490-tools-2.js |
| symExample | 36198 | 7 | — | 0490-tools-2.js |
| symSlider | 36206 | 28 | — | 0490-tools-2.js |
| openSymCard | 36235 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36262 | 33 | — | 0490-tools-2.js |
| openCard | 36296 | 34 | — | 0490-tools-2.js |
| autoArgs | 36331 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36332 | 27 | — | 0490-tools-2.js |
| keyWhere | 36363 | 8 | — | 0490-tools-2.js |
| howShown | 36371 | 1 | — | 0490-tools-2.js |
| howGo | 36372 | 1 | — | 0490-tools-2.js |
| howRow | 36373 | 9 | — | 0490-tools-2.js |
| cardForLine | 36383 | 24 | — | 0490-tools-2.js |
| cardKeys | 36408 | 1 | — | 0490-tools-2.js |
| cardHow | 36413 | 7 | — | 0490-tools-2.js |
| lsE | 36421 | 1 | — | 0490-tools-2.js |
| lsS | 36422 | 1 | — | 0490-tools-2.js |
| ownText | 36424 | 1 | — | 0490-tools-2.js |
| lessonFill | 36435 | 10 | — | 0490-tools-2.js |
| prHow | 36447 | 1 | — | 0490-tools-2.js |
| unitSheet | 36450 | 10 | — | 0490-tools-2.js |
| newestLine | 36463 | 1 | — | 0490-tools-2.js |
| openToolId | 36464 | 1 | — | 0490-tools-2.js |
| open3dTry | 36465 | 7 | — | 0490-tools-2.js |
| needLine | 36472 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36473 | 36 | — | 0490-tools-2.js |
| openAppCard | 36509 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36528 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36533 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36541 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36553 | 8 | — | 0500-lists.js |
| openLists | 36561 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36585 | 2 | — | 0510-result-actions.js |
| copyActs | 36587 | 1 | — | 0510-result-actions.js |
| valueSheet | 36588 | 6 | — | 0510-result-actions.js |
| resultSheet | 36602 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36615 | 7 | — | 0510-result-actions.js |
| keepResult | 36630 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36640 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36816 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37024 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37066 | 1 | — | 0520-settings.js |
| updateChips | 37067 | 12 | — | 0520-settings.js |
| fitBar | 37087 | 6 | — | 0520-settings.js |
| fitEntry | 37112 | 28 | — | 0520-settings.js |
| fieldInSight | 37142 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37152 | 10 | — | 0520-settings.js |
| precisionOther | 37163 | 6 | — | 0520-settings.js |
| cycle | 37169 | 7 | — | 0520-settings.js |
| quickNow | 37180 | 1 | — | 0520-settings.js |
| quickSheet | 37181 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37203 | 6 | — | 0520-settings.js |
| saveSettings | 37214 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37232 | 5 | — | 0530-about.js |
| shareApp | 37238 | 6 | — | 0530-about.js |
| sendFeedback | 37246 | 9 | — | 0530-about.js |
| openAbout | 37255 | 53 | — | 0530-about.js |
| loadLicenses | 37309 | 10 | — | 0530-about.js |
| openLicenses | 37319 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37348 | 1 | — | 0540-pro.js |
| proPrompt | 37354 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37391 | 5 | — | 0540-pro.js |
| openTerms | 37399 | 1 | — | 0540-pro.js |
| cautionLine | 37405 | 4 | — | 0540-pro.js |
| joinSentences | 37410 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37415 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37427 | 1 | — | 0540-pro.js |
| PRO_LINE | 37429 | 24 | — | 0540-pro.js |
| PRO_INFO | 37454 | 32 | — | 0540-pro.js |
| proFeatures | 37490 | 7 | — | 0540-pro.js |
| proIco | 37520 | 6 | — | 0540-pro.js |
| freeFeatures | 37527 | 6 | — | 0540-pro.js |
| openPro | 37533 | 7 | — | 0540-pro.js |
| proStrip | 37544 | 18 | — | 0540-pro.js |
| fillPro | 37562 | 78 | — | 0540-pro.js |
| buyPro | 37640 | 4 | — | 0540-pro.js |
| restorePro | 37644 | 5 | — | 0540-pro.js |
| proChanged | 37650 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37666 | 30 | — | 0550-export.js |
| plainNumber | 37701 | 4 | — | 0550-export.js |
| clearHistImport | 37713 | 4 | histImport | 0550-export.js |
| importHistory | 37717 | 6 | histImport | 0550-export.js |
| csvContext | 37738 | 6 | — | 0550-export.js |
| readContext | 37744 | 13 | — | 0550-export.js |
| mapSnapshot | 37757 | 1 | — | 0550-export.js |
| fitFormOk | 37762 | 1 | — | 0550-export.js |
| histArith | 37763 | 1 | — | 0550-export.js |
| histValueOk | 37764 | 1 | — | 0550-export.js |
| saysExact | 37767 | 1 | — | 0550-export.js |
| keptValueOk | 37768 | 1 | — | 0550-export.js |
| histDec | 37776 | 1 | — | 0550-export.js |
| histKindCell | 37784 | 1 | — | 0550-export.js |
| histValueCell | 37792 | 1 | — | 0550-export.js |
| histSolFits | 37795 | 9 | — | 0550-export.js |
| histValueFits | 37807 | 21 | — | 0550-export.js |
| histToolFromFile | 37832 | 15 | — | 0550-export.js |
| exprForm | 37851 | 1 | — | 0550-export.js |
| histKeyExpr | 37852 | 1 | — | 0550-export.js |
| histFromComma | 37854 | 7 | — | 0550-export.js |
| histFromFile | 37865 | 6 | — | 0550-export.js |
| histExprFromFile | 37874 | 4 | — | 0550-export.js |
| histMinute | 37880 | 1 | — | 0550-export.js |
| histFileSame | 37893 | 23 | — | 0550-export.js |
| histAnswerKey | 37919 | 6 | — | 0550-export.js |
| histSameLine | 37928 | 2 | — | 0550-export.js |
| renumberRead | 37934 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37949 | 6 | — | 0550-export.js |
| parseHistoryFile | 37956 | 98 | — | 0550-export.js |
| histCsvKey | 38079 | 1 | — | 0550-export.js |
| readHistoryFile | 38088 | 85 | histPinned | 0550-export.js |
| historyFileText | 38177 | 1 | — | 0550-export.js |
| exportHistory | 38180 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38204 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38209 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38217 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38227 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38233 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38242 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38260 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38290 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38313 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38325 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38336 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38374 | 7 | — | 0570-back-pause.js |
| resetKeys | 38385 | 5 | — | 0570-back-pause.js |
| resetSheet | 38390 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38415 | 12 | — | 0570-back-pause.js |
| undoReady | 38429 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38433 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38435 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38438 | 7 | — | 0570-back-pause.js |
| resetAll | 38445 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38475 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38484 | 23 | — | 0570-back-pause.js |
| defsOf | 38507 | 1 | — | 0570-back-pause.js |
| namesGone | 38509 | 10 | — | 0570-back-pause.js |
| putBackLater | 38522 | 7 | — | 0570-back-pause.js |
| lostSheet | 38531 | 10 | — | 0570-back-pause.js |
| resetUndo | 38541 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38602 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38611 | 4 | — | 0570-back-pause.js |
| plainObj | 38615 | 1 | — | 0570-back-pause.js |
| keptInner | 38617 | 1 | — | 0570-back-pause.js |
| nameOk | 38619 | 1 | — | 0570-back-pause.js |
| textOk | 38620 | 1 | — | 0570-back-pause.js |
| defVarOk | 38621 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38622 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38625 | 2 | — | 0570-back-pause.js |
| backupValue | 38628 | 57 | — | 0570-back-pause.js |
| backupCheck | 38688 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38737 | 4 | — | 0570-back-pause.js |
| utf8Size | 38762 | 10 | — | 0570-back-pause.js |
| megabytes | 38772 | 1 | — | 0570-back-pause.js |
| groupedInt | 38773 | 1 | — | 0570-back-pause.js |
| backupOver | 38775 | 35 | — | 0570-back-pause.js |
| backupData | 38811 | 24 | — | 0570-back-pause.js |
| backupExport | 38835 | 31 | — | 0570-back-pause.js |
| backupSaved | 38867 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38881 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38899 | 13 | — | 0570-back-pause.js |
| backupArrived | 38913 | 7 | — | 0570-back-pause.js |
| backupSheet | 38921 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38951 | 1 | — | 0570-back-pause.js |
| defineEach | 38953 | 13 | — | 0570-back-pause.js |
| backupApply | 38966 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39017 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39018 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39051 | 3 | — | 0580-boot.js |
| activeSkin | 39054 | 1 | — | 0580-boot.js |
| skinFace | 39056 | 6 | — | 0580-boot.js |
| openSettingAt | 39063 | 8 | — | 0580-boot.js |
| openThemes | 39072 | 5 | — | 0580-boot.js |
| closeSkinTip | 39082 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39083 | 21 | skinTip | 0580-boot.js |
| tellBars | 39107 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39117 | 7 | — | 0580-boot.js |
| addKeyHint | 39125 | 4 | — | 0580-boot.js |
| syncKeyHints | 39129 | 6 | — | 0580-boot.js |
| fitKeyHints | 39137 | 13 | — | 0580-boot.js |
| applyTheme | 39151 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39182 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39207 | 19 | — | 0580-boot.js |
| chooseLanguage | 39229 | 5 | — | 0580-boot.js |
| langAutoLabel | 39235 | 5 | — | 0580-boot.js |
| langAutoNote | 39240 | 1 | — | 0580-boot.js |
| setLanguage | 39241 | 25 | — | 0580-boot.js |
| laterScript | 39294 | 19 | — | 0580-boot.js |
| holdTaps | 39314 | 14 | — | 0580-boot.js |
| readKatex | 39329 | 13 | — | 0580-boot.js |
| afterStart | 39343 | 1 | — | 0580-boot.js |
| boot | 39344 | 33 | — | 0580-boot.js |
| startEngine | 39377 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39422 | 8 | — | 0580-boot.js |
