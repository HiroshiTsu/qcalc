# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,482、ページの関数の一番上の関数 1,812、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24856 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33047 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32065 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26276 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5821 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33970 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24600 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27731 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29868 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14926 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36828 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18308 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26946 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23685 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9806 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20991 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35119 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22678 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21763 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18531 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12330 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23477 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31658 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28160 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19095 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34814 | 146 | tools | 0480-tools-1.js |
| revShells | 17787 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18051 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5117 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15630 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12500 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1921 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2916 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1742 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11548 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1928 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2421 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28341 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 8916 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2883 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28454 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31937 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1925 | 60 | 2 | keepLine, releaseKept |
| histSel | 1902 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1930 | 8 | 2 | liveCell, liveCellOff |
| page | 2212 | 8 | 2 | setPage, settingsChanged |
| sugData | 13668 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1904 | 5 | 2 | memAdd, memOp |
| backupTip | 39028 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1902 | 4 | 2 | closeNews, showNews |
| fromBand | 1931 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5743 | 4 | 2 | commit, commitWork |
| stopping | 5743 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39093 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1902 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1930 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2001 | 2 | 2 | autoFold, foldKeys |
| refitT | 895 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 979 | 1 | 2 | openSettings, saveSettings |
| livePending | 1929 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3650 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5743 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 12989 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13668 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37722 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38336 | 1 | 2 | fileSaved, saveText |
| S | 944 | 81 | 1 | openSettings |
| NF | 1011 | 46 | 1 | applyNumFmt |
| commaMode | 1011 | 30 | 1 | applyNumFmt |
| engineReady | 3650 | 13 | 1 | tryEngine |
| ansNos | 1760 | 10 | 1 | setAnsNos |
| PRO | 1300 | 6 | 1 | proChanged |
| dualKeys | 2421 | 6 | 1 | applyDualKeys |
| keysFolded | 2465 | 6 | 1 | foldKeys |
| rpnKeys | 2376 | 5 | 1 | buildKeypad |
| histTouching | 1944 | 4 | 1 | histTouchEnd |
| digitsSeen | 29284 | 4 | 1 | digitsMark |
| histReveal | 1934 | 3 | 1 | revealHistLine |
| pinch | 2061 | 3 | 1 | bindPinch |
| engineName | 37234 | 3 | 1 | tryEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1929 | 2 | 1 | showPreview |
| progEl | 2593 | 2 | 1 | progBand |
| rpnEl | 2793 | 2 | 1 | rpnPaint |
| previewTimer | 3650 | 2 | 1 | exprChanged |
| busyTimer | 5743 | 2 | 1 | commitWork |
| flashTimer | 6114 | 2 | 1 | flashRecorded |
| iRad | 16041 | 2 | 1 | computeCurveSolid |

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
| treeProblem | 3712 | 26 | — | 0090-elements-2.js |
| isOpen | 3739 | 1 | — | 0090-elements-2.js |
| updateMathView | 3743 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3776 | 9 | — | 0090-elements-2.js |
| mathMarks | 3788 | 9 | — | 0090-elements-2.js |
| naturalSource | 3803 | 8 | — | 0090-elements-2.js |
| revealAt | 3811 | 10 | — | 0090-elements-2.js |
| revealIn | 3822 | 5 | — | 0090-elements-2.js |
| inputNotes | 3873 | 72 | — | 0090-elements-2.js |
| withNotes | 3947 | 10 | — | 0090-elements-2.js |
| previewFor | 3959 | 24 | — | 0090-elements-2.js |
| previewAnswer | 3984 | 9 | — | 0090-elements-2.js |
| previewRefs | 3996 | 9 | — | 0090-elements-2.js |
| stopPreview | 4007 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4008 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4047 | 17 | — | 0090-elements-2.js |
| resultOf | 4066 | 1 | — | 0090-elements-2.js |
| shownText | 4067 | 6 | — | 0090-elements-2.js |
| displayResult | 4073 | 7 | — | 0090-elements-2.js |
| typedAgain | 4084 | 5 | — | 0090-elements-2.js |
| copyResultText | 4089 | 5 | — | 0090-elements-2.js |
| latexOf | 4097 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4131 | 20 | — | 0090-elements-2.js |
| ungroupText | 4153 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4159 | 4 | — | 0090-elements-2.js |
| resultText | 4163 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4174 | 40 | — | 0090-elements-2.js |
| supText | 4227 | 1 | — | 0090-elements-2.js |
| topApprox | 4229 | 13 | — | 0090-elements-2.js |
| answerWords | 4245 | 6 | — | 0090-elements-2.js |
| resultLines | 4252 | 7 | — | 0090-elements-2.js |
| hasUnits | 4260 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4268 | 7 | — | 0090-elements-2.js |
| numberNodes | 4278 | 41 | — | 0090-elements-2.js |
| plainInto | 4320 | 14 | — | 0090-elements-2.js |
| groupText | 4340 | 14 | — | 0090-elements-2.js |
| mathWords | 4358 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4422 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4453 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4490 | 7 | — | 0090-elements-2.js |
| showResult | 4497 | 20 | — | 0090-elements-2.js |
| showReply | 4517 | 1 | — | 0090-elements-2.js |
| fitLines | 4520 | 34 | — | 0090-elements-2.js |
| isMathWord | 4557 | 1 | — | 0090-elements-2.js |
| mathResult | 4560 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4774 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4775 | 6 | — | 0090-elements-2.js |
| argName | 4861 | 8 | — | 0090-elements-2.js |
| argNames | 4869 | 1 | — | 0090-elements-2.js |
| kindText | 4870 | 7 | — | 0090-elements-2.js |
| localMessage | 4879 | 16 | — | 0090-elements-2.js |
| sayable | 4903 | 1 | — | 0090-elements-2.js |
| POLE | 4904 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4905 | 1 | — | 0090-elements-2.js |
| typedCall | 4907 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 4911 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4922 | 1 | — | 0100-giac-1.js |
| casKind | 4926 | 4 | — | 0100-giac-1.js |
| lateReply | 4930 | 1 | — | 0100-giac-1.js |
| casUnsolved | 4932 | 10 | — | 0100-giac-1.js |
| typedDecimal | 4945 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 4946 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4956 | 7 | — | 0100-giac-1.js |
| casHint | 4964 | 13 | — | 0100-giac-1.js |
| casLoad | 4980 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4984 | 9 | — | 0100-giac-1.js |
| casFailText | 4995 | 1 | — | 0100-giac-1.js |
| casPlain | 5002 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5003 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5008 | 6 | — | 0100-giac-1.js |
| casChecks | 5017 | 1 | — | 0100-giac-1.js |
| casSame | 5018 | 1 | — | 0100-giac-1.js |
| casClose | 5018 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5019 | 1 | — | 0100-giac-1.js |
| casCheck | 5019 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5026 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5056 | 21 | — | 0100-giac-1.js |
| casAngled | 5082 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5088 | 16 | — | 0100-giac-1.js |
| casSigned | 5107 | 9 | — | 0100-giac-1.js |
| casTry | 5117 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5265 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5288 | 65 | — | 0100-giac-1.js |
| whyNone | 5354 | 6 | — | 0100-giac-1.js |
| topArgs | 5361 | 10 | — | 0100-giac-1.js |
| orderNote | 5373 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5376 | 1 | — | 0100-giac-1.js |
| engineForm | 5377 | 1 | — | 0100-giac-1.js |
| exactAgain | 5388 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5399 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5437 | 15 | — | 0100-giac-1.js |
| quantityName | 5452 | 1 | — | 0100-giac-1.js |
| dimText | 5454 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5466 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5476 | 11 | — | 0100-giac-1.js |
| targetOf | 5488 | 19 | — | 0100-giac-1.js |
| dimSum | 5508 | 1 | — | 0100-giac-1.js |
| powersOf | 5509 | 1 | — | 0100-giac-1.js |
| sourceOf | 5511 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5530 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5531 | 1 | — | 0100-giac-1.js |
| otherKind | 5532 | 1 | — | 0100-giac-1.js |
| nearKind | 5535 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5593 | 25 | — | 0100-giac-1.js |
| showPreview | 5626 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5638 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5639 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5640 | 39 | — | 0100-giac-1.js |
| inchHint | 5682 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5696 | 1 | — | 0100-giac-1.js |
| symbolNote | 5699 | 21 | — | 0100-giac-1.js |
| inNote | 5721 | 4 | — | 0100-giac-1.js |
| inchNote | 5725 | 10 | — | 0100-giac-1.js |
| cutMessage | 5736 | 6 | — | 0100-giac-1.js |
| STARTING | 5743 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5758 | 1 | — | 0100-giac-1.js |
| fieldStep | 5759 | 1 | — | 0100-giac-1.js |
| later | 5760 | 1 | — | 0100-giac-1.js |
| waits | 5761 | 1 | — | 0100-giac-1.js |
| commit | 5782 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5801 | 5 | — | 0100-giac-1.js |
| unanswered | 5808 | 7 | — | 0100-giac-1.js |
| exactCame | 5818 | 3 | — | 0100-giac-1.js |
| commitWork | 5821 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6106 | 1 | — | 0100-giac-1.js |
| keptStale | 6107 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6111 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6115 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6125 | 12 | — | 0100-giac-1.js |
| keepLine | 6137 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6178 | 20 | — | 0100-giac-1.js |
| releaseKept | 6200 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6232 | 1 | — | 0100-giac-1.js |
| keptCut | 6239 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6290 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6315 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6348 | 16 | — | 0100-giac-1.js |
| definitionKept | 6366 | 23 | — | 0100-giac-1.js |
| definitionMade | 6389 | 11 | — | 0100-giac-1.js |
| setInput | 6400 | 12 | — | 0100-giac-1.js |
| hasAns | 6418 | 1 | — | 0110-giac-2.js |
| ansResolved | 6419 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6440 | 7 | — | 0110-giac-2.js |
| announce | 6472 | 7 | — | 0110-giac-2.js |
| formBoxes | 6505 | 1 | — | 0110-giac-2.js |
| cfRow | 6507 | 1 | — | 0110-giac-2.js |
| cfCol | 6508 | 1 | — | 0110-giac-2.js |
| cfOp | 6509 | 1 | — | 0110-giac-2.js |
| cfBig | 6510 | 1 | — | 0110-giac-2.js |
| cfT | 6511 | 1 | — | 0110-giac-2.js |
| cfLbl | 6512 | 1 | — | 0110-giac-2.js |
| textWidth | 6612 | 1 | — | 0110-giac-2.js |
| cfTeX | 6614 | 1 | — | 0110-giac-2.js |
| renderTeX | 6615 | 4 | — | 0110-giac-2.js |
| scanBox | 6623 | 11 | — | 0110-giac-2.js |
| boxText | 6635 | 5 | — | 0110-giac-2.js |
| asUnknown | 6643 | 5 | — | 0110-giac-2.js |
| formUnknown | 6651 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6653 | 9 | — | 0110-giac-2.js |
| formVar | 6663 | 5 | — | 0110-giac-2.js |
| formValue | 6668 | 10 | — | 0110-giac-2.js |
| eqNames | 6679 | 4 | — | 0110-giac-2.js |
| countEq | 6683 | 1 | — | 0110-giac-2.js |
| formProblems | 6685 | 36 | — | 0110-giac-2.js |
| formMissing | 6722 | 9 | — | 0110-giac-2.js |
| openForm | 6732 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6855 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6917 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6941 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6991 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6995 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7030 | 7 | — | 0110-giac-2.js |
| showCellPos | 7037 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7042 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7071 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7081 | 1 | — | 0110-giac-2.js |
| buildEquations | 7082 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7116 | 2 | — | 0110-giac-2.js |
| removeEquation | 7118 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7129 | 6 | — | 0110-giac-2.js |
| eqSide | 7136 | 5 | — | 0110-giac-2.js |
| solveExpr | 7141 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7155 | 4 | — | 0110-giac-2.js |
| closeForm | 7159 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7171 | 4 | — | 0110-giac-2.js |
| focusBox | 7178 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7187 | 11 | — | 0110-giac-2.js |
| formEnter | 7201 | 17 | — | 0110-giac-2.js |
| formChanged | 7218 | 68 | — | 0110-giac-2.js |
| revealResult | 7290 | 14 | — | 0110-giac-2.js |
| formInsert | 7305 | 17 | — | 0110-giac-2.js |
| formCalculate | 7322 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7355 | 8 | — | 0110-giac-2.js |
| formRestore | 7363 | 8 | — | 0110-giac-2.js |
| formRemember | 7372 | 19 | — | 0110-giac-2.js |
| keepDraft | 7394 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7399 | 5 | — | 0110-giac-2.js |
| formStep | 7405 | 14 | — | 0110-giac-2.js |
| formClear | 7419 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7430 | 23 | — | 0110-giac-2.js |
| matrixCells | 7454 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7464 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7477 | 8 | — | 0110-giac-2.js |
| tableIn | 7494 | 18 | — | 0110-giac-2.js |
| splitRow | 7512 | 1 | — | 0110-giac-2.js |
| pasteValue | 7528 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7536 | 10 | — | 0110-giac-2.js |
| pastedValues | 7547 | 7 | — | 0110-giac-2.js |
| pastedCells | 7555 | 8 | — | 0110-giac-2.js |
| pasteText | 7565 | 6 | — | 0110-giac-2.js |
| clipApi | 7574 | 1 | — | 0110-giac-2.js |
| clipShow | 7577 | 4 | — | 0110-giac-2.js |
| clipLook | 7581 | 8 | — | 0110-giac-2.js |
| clipPaste | 7589 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7602 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7671 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7680 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7709 | 27 | — | 0110-giac-2.js |
| parseBlock | 7737 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7751 | 21 | — | 0110-giac-2.js |
| formPaste | 7772 | 28 | — | 0110-giac-2.js |
| splitTop | 7802 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7813 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7856 | 9 | — | 0110-giac-2.js |
| hasX | 7871 | 1 | — | 0110-giac-2.js |
| r6 | 7872 | 1 | — | 0110-giac-2.js |
| eqVars | 7873 | 4 | — | 0110-giac-2.js |
| formGraphable | 7877 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7897 | 12 | — | 0110-giac-2.js |
| around | 7909 | 1 | — | 0110-giac-2.js |
| pairText | 7911 | 1 | — | 0110-giac-2.js |
| formGraph | 7912 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7996 | 11 | — | 0120-giac-3.js |
| plotSystem | 8008 | 15 | — | 0120-giac-3.js |
| matrixRows | 8034 | 15 | — | 0120-giac-3.js |
| graphRoute | 8049 | 39 | — | 0120-giac-3.js |
| graphOf | 8088 | 23 | — | 0120-giac-3.js |
| graphLabel | 8112 | 2 | — | 0120-giac-3.js |
| plottable | 8119 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8128 | 1 | — | 0120-giac-3.js |
| beforeClose | 8130 | 4 | — | 0120-giac-3.js |
| selectBox | 8136 | 17 | — | 0120-giac-3.js |
| firstPart | 8155 | 1 | — | 0120-giac-3.js |
| referenceParts | 8169 | 1 | — | 0120-giac-3.js |
| referenceText | 8170 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8171 | 1 | — | 0120-giac-3.js |
| lineRefs | 8173 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8174 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8201 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8223 | 1 | — | 0120-giac-3.js |
| asValue | 8226 | 1 | — | 0120-giac-3.js |
| refsPut | 8228 | 23 | — | 0120-giac-3.js |
| putAns | 8257 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8268 | 1 | — | 0120-giac-3.js |
| isOwnName | 8279 | 1 | — | 0120-giac-3.js |
| ansApart | 8280 | 1 | — | 0120-giac-3.js |
| ansFixed | 8281 | 12 | — | 0120-giac-3.js |
| ansNot | 8293 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8307 | 1 | — | 0120-giac-3.js |
| hasConstant | 8340 | 4 | — | 0120-giac-3.js |
| rowValue | 8345 | 9 | — | 0120-giac-3.js |
| wrapValue | 8359 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8362 | 7 | — | 0120-giac-3.js |
| roundHowText | 8370 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8376 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8382 | 1 | — | 0120-giac-3.js |
| sureZeros | 8387 | 6 | — | 0120-giac-3.js |
| endsOf | 8394 | 4 | — | 0120-giac-3.js |
| farFrom | 8399 | 8 | — | 0120-giac-3.js |
| halfUlp | 8408 | 1 | — | 0120-giac-3.js |
| keptValue | 8416 | 11 | — | 0120-giac-3.js |
| applyUnc | 8429 | 1 | — | 0120-giac-3.js |
| settlePM | 8434 | 1 | — | 0120-giac-3.js |
| settleUnc | 8439 | 24 | — | 0120-giac-3.js |
| pmRight | 8480 | 1 | — | 0120-giac-3.js |
| lossKind | 8481 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8496 | 1 | — | 0120-giac-3.js |
| lossFound | 8500 | 18 | — | 0120-giac-3.js |
| settleLoss | 8520 | 35 | — | 0120-giac-3.js |
| lossPreview | 8557 | 6 | — | 0120-giac-3.js |
| decParts | 8565 | 1 | — | 0120-giac-3.js |
| sigDigits | 8567 | 1 | — | 0120-giac-3.js |
| roundSig | 8569 | 1 | — | 0120-giac-3.js |
| decAgree | 8571 | 1 | — | 0120-giac-3.js |
| curPrecision | 8573 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8577 | 1 | — | 0120-giac-3.js |
| ansBack | 8593 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8611 | 1 | — | 0120-giac-3.js |
| bigGet | 8617 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8620 | 1 | — | 0120-giac-3.js |
| bigTried | 8621 | 1 | — | 0120-giac-3.js |
| hpGet | 8622 | 1 | — | 0120-giac-3.js |
| selUnc | 8626 | 5 | — | 0120-giac-3.js |
| lineUsable | 8632 | 1 | — | 0120-giac-3.js |
| refApprox | 8634 | 7 | — | 0120-giac-3.js |
| refineRefs | 8645 | 36 | — | 0120-giac-3.js |
| askExact | 8691 | 8 | — | 0120-giac-3.js |
| askValue | 8699 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8715 | 23 | — | 0120-giac-3.js |
| knowSure | 8740 | 26 | — | 0120-giac-3.js |
| sureRefs | 8767 | 6 | — | 0120-giac-3.js |
| lineAgain | 8778 | 1 | — | 0120-giac-3.js |
| ungrouped | 8779 | 1 | — | 0120-giac-3.js |
| bigExact | 8780 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8821 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8833 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8839 | 4 | — | 0120-giac-3.js |
| insertResult | 8844 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8883 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8892 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8894 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8900 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8901 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8909 | 1 | — | 0120-giac-3.js |
| renderHistory | 8917 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8956 | 6 | — | 0120-giac-3.js |
| drawOlder | 8962 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8980 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8984 | 12 | — | 0120-giac-3.js |
| historyItem | 8997 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9060 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9086 | 16 | — | 0120-giac-3.js |
| oneItems | 9109 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9110 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9111 | 11 | — | 0120-giac-3.js |
| oneLines | 9122 | 14 | — | 0120-giac-3.js |
| edgeFade | 9138 | 6 | — | 0120-giac-3.js |
| fadeSel | 9148 | 1 | — | 0120-giac-3.js |
| fadesIn | 9149 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9162 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9174 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9205 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9257 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9258 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9266 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9301 | 1 | — | 0120-giac-3.js |
| historyMenu | 9302 | 93 | — | 0120-giac-3.js |
| functionOfX | 9398 | 8 | — | 0120-giac-3.js |
| outerParens | 9407 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9426 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9485 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9495 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9505 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9518 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9523 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9535 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9537 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9550 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9553 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9573 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9579 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9580 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9587 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9617 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9618 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9622 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9640 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9758 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9806 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9997 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10059 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10094 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10115 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11229 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11243 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11246 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11252 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11253 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11270 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11274 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11275 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11287 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11297 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11359 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11399 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11532 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11574 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11581 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11582 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11594 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11595 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11596 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11597 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11603 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11629 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11643 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11650 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11666 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11735 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11777 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11786 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11795 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11804 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11814 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11830 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11838 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11844 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11860 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11865 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11877 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11878 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11880 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11883 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11889 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11902 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11903 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11905 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11912 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11933 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11944 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11955 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11976 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11986 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11996 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12003 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12011 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12012 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12061 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12065 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12075 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12124 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12142 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12143 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12144 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12145 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12148 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12153 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12160 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12163 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12176 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12178 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12189 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12197 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12225 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12227 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12241 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12257 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12291 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12305 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12312 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12313 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12325 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12330 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12492 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12502 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12520 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12529 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12550 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12556 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12577 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12583 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12593 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12608 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12640 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12645 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12684 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12714 | 4 | — | 0150-a-line-of-the.js |
| layers | 12718 | 17 | — | 0150-a-line-of-the.js |
| panel | 12737 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12782 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12857 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12865 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12882 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12933 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12963 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12990 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12995 | 14 | — | 0160-examples.js |
| runStarter | 13009 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13019 | 1 | — | 0160-examples.js |
| useExample | 13161 | 4 | — | 0160-examples.js |
| openExamples | 13165 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13201 | 8 | — | 0170-catalogs.js |
| readCatalog | 13216 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13282 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13290 | 7 | — | 0170-catalogs.js |
| catName | 13338 | 1 | — | 0170-catalogs.js |
| openCatalog | 13508 | 67 | — | 0170-catalogs.js |
| localName | 13580 | 8 | — | 0170-catalogs.js |
| catalogRow | 13588 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13628 | 6 | — | 0170-catalogs.js |
| argSep | 13636 | 1 | — | 0170-catalogs.js |
| syntaxText | 13637 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13648 | 4 | — | 0170-catalogs.js |
| useItem | 13652 | 5 | — | 0170-catalogs.js |
| unitText | 13695 | 5 | — | 0170-catalogs.js |
| loadSugData | 13700 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13707 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13735 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13751 | 15 | — | 0170-catalogs.js |
| unitsIn | 13768 | 14 | — | 0170-catalogs.js |
| unitNote | 13782 | 1 | — | 0170-catalogs.js |
| conversionChips | 13820 | 13 | — | 0170-catalogs.js |
| nameChips | 13835 | 40 | — | 0170-catalogs.js |
| unitCategory | 13876 | 4 | — | 0170-catalogs.js |
| showSuggest | 13880 | 11 | — | 0170-catalogs.js |
| applySuggest | 13892 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13919 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13961 | 62 | — | 0170-catalogs.js |
| argContext | 14029 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14047 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14084 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14116 | 1 | — | 0180-plot.js |
| topParts | 14118 | 12 | — | 0180-plot.js |
| topEquals | 14131 | 9 | — | 0180-plot.js |
| polarText | 14141 | 1 | — | 0180-plot.js |
| lineItems | 14143 | 28 | — | 0180-plot.js |
| equal2dKey | 14175 | 1 | — | 0180-plot.js |
| equal2dFor | 14176 | 9 | — | 0180-plot.js |
| plotItems | 14185 | 7 | — | 0180-plot.js |
| itemDefines | 14195 | 1 | — | 0180-plot.js |
| boxKind | 14210 | 1 | — | 0180-plot.js |
| tRange | 14212 | 1 | — | 0180-plot.js |
| sampleCurve | 14214 | 28 | — | 0180-plot.js |
| marchCells | 14244 | 48 | — | 0180-plot.js |
| gridAxis | 14292 | 1 | — | 0180-plot.js |
| computeImplicit | 14294 | 50 | — | 0180-plot.js |
| implicitWindow | 14345 | 8 | — | 0180-plot.js |
| shownExpr | 14356 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14368 | 1 | — | 0190-sliders.js |
| fkLetters | 14371 | 4 | — | 0190-sliders.js |
| sliderLetters | 14375 | 10 | — | 0190-sliders.js |
| withSliders | 14386 | 4 | — | 0190-sliders.js |
| sliderOf | 14393 | 9 | — | 0190-sliders.js |
| sliderSet | 14402 | 5 | — | 0190-sliders.js |
| sliderValues | 14407 | 5 | — | 0190-sliders.js |
| sliderShown | 14412 | 1 | — | 0190-sliders.js |
| sliderBox | 14415 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14543 | 22 | — | 0190-sliders.js |
| sliderGif | 14567 | 39 | — | 0190-sliders.js |
| frameWithBand | 14607 | 12 | — | 0190-sliders.js |
| closedCurve | 14621 | 6 | — | 0190-sliders.js |
| selfCrossings | 14633 | 35 | — | 0190-sliders.js |
| crossesItself | 14668 | 40 | — | 0190-sliders.js |
| polarCover | 14717 | 42 | — | 0190-sliders.js |
| overlapShare | 14759 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14799 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14830 | 1 | — | 0190-sliders.js |
| curveValue | 14831 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14852 | 23 | — | 0190-sliders.js |
| computeCurves | 14875 | 12 | — | 0190-sliders.js |
| curvesBox | 14888 | 8 | — | 0190-sliders.js |
| drawCurves | 14896 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14916 | 10 | — | 0190-sliders.js |
| openPlot | 14926 | 213 | — | 0190-sliders.js |
| openPlotWith | 15147 | 30 | — | 0190-sliders.js |
| askEngine | 15182 | 4 | — | 0190-sliders.js |
| askNumber | 15191 | 4 | — | 0190-sliders.js |
| askText | 15197 | 1 | — | 0190-sliders.js |
| withoutC | 15201 | 8 | — | 0190-sliders.js |
| applyPending | 15210 | 45 | — | 0190-sliders.js |
| compute | 15255 | 98 | — | 0190-sliders.js |
| autoView | 15353 | 50 | — | 0190-sliders.js |
| ctlRoom | 15404 | 4 | — | 0190-sliders.js |
| withoutRoom | 15409 | 5 | — | 0190-sliders.js |
| gifRoom | 15415 | 5 | — | 0190-sliders.js |
| niceStep | 15420 | 6 | — | 0190-sliders.js |
| fmt | 15427 | 7 | — | 0190-sliders.js |
| gridValues | 15436 | 8 | — | 0190-sliders.js |
| viewOk | 15445 | 4 | — | 0190-sliders.js |
| draw | 15449 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15560 | 27 | — | 0190-sliders.js |
| shortValue | 15589 | 10 | — | 0190-sliders.js |
| zoom | 15599 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15630 | 134 | — | 0190-sliders.js |
| showPoint | 15764 | 22 | — | 0190-sliders.js |
| setItems | 15787 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15819 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15867 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15868 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15873 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15889 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15893 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15894 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15909 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15938 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15952 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15977 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16039 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16044 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16045 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16047 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16051 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16063 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16077 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16083 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16092 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16118 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16136 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16160 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16172 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16184 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16186 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16194 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16214 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16237 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16245 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16247 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16261 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16287 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16289 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16295 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16317 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16319 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16339 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16362 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16368 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16375 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16397 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16428 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16434 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16444 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16476 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16496 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16498 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16508 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16526 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16534 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16541 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16558 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16570 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16583 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16585 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16590 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16596 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16597 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16599 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16600 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16607 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16617 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16625 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16677 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16698 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16703 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16711 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16726 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16758 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16827 | 65 | — | 0230-area.js |
| syncAreaBox | 16893 | 8 | — | 0230-area.js |
| setAreaOpen | 16903 | 11 | — | 0230-area.js |
| revToggled | 16916 | 11 | — | 0230-area.js |
| revFailed | 16935 | 6 | — | 0230-area.js |
| revLit | 16941 | 1 | — | 0230-area.js |
| revTo3d | 16942 | 25 | — | 0230-area.js |
| revHint | 16969 | 13 | — | 0230-area.js |
| revReady | 16984 | 7 | — | 0230-area.js |
| buildShapes | 16995 | 27 | — | 0230-area.js |
| buildShapes2d | 17022 | 1 | — | 0230-area.js |
| drawShape2d | 17025 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17037 | 23 | — | 0230-area.js |
| areaG | 17060 | 1 | — | 0230-area.js |
| areaTyped | 17064 | 1 | — | 0230-area.js |
| areaPairChanged | 17065 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17137 | 16 | — | 0230-area.js |
| findCrossings | 17157 | 44 | — | 0230-area.js |
| crossingsOver | 17204 | 12 | — | 0230-area.js |
| short | 17217 | 1 | — | 0230-area.js |
| splitRoots | 17219 | 8 | — | 0230-area.js |
| computeArea | 17230 | 12 | — | 0230-area.js |
| areaNotDrawn | 17243 | 10 | — | 0230-area.js |
| areaKey | 17254 | 4 | — | 0230-area.js |
| showAreaMode | 17258 | 7 | — | 0230-area.js |
| setAreaMode | 17265 | 11 | — | 0230-area.js |
| revealArea | 17277 | 9 | — | 0230-area.js |
| computeAreaOnly | 17287 | 95 | — | 0230-area.js |
| seriesY | 17384 | 11 | — | 0230-area.js |
| drawArea | 17395 | 88 | — | 0230-area.js |
| fmtK | 17484 | 5 | — | 0230-area.js |
| revState | 17490 | 4 | — | 0230-area.js |
| revUndoable | 17494 | 12 | — | 0230-area.js |
| revRestore | 17506 | 7 | — | 0230-area.js |
| revOpen | 17514 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17533 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17534 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17536 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17541 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17553 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17556 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17569 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17584 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17633 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17640 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17647 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17658 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17681 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17702 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17716 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17726 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17730 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17785 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17787 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17933 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17960 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18051 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18197 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18229 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18242 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18258 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18259 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18261 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18273 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18286 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18293 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18297 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18308 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18514 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18531 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18697 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18715 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18718 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18742 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18762 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18769 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18794 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18807 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18873 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18986 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19021 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19034 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19064 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19086 | 1 | — | 0260-volume.js |
| shapeTo3d | 19088 | 7 | — | 0260-volume.js |
| buildVolume3d | 19095 | 146 | — | 0260-volume.js |
| volumeAuto | 19243 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19255 | 7 | — | 0260-volume.js |
| drawSphere | 19264 | 26 | — | 0260-volume.js |
| clearVolume | 19291 | 8 | — | 0260-volume.js |
| setVolumeShade | 19301 | 15 | — | 0260-volume.js |
| solidNow | 19324 | 7 | — | 0260-volume.js |
| showSolidValues | 19331 | 17 | — | 0260-volume.js |
| solidRefresh | 19349 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19354 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19361 | 30 | — | 0260-volume.js |
| volumeSetup | 19392 | 10 | — | 0260-volume.js |
| realRegion | 19412 | 10 | — | 0260-volume.js |
| findRealRegion | 19422 | 58 | — | 0260-volume.js |
| signChanges | 19481 | 9 | — | 0260-volume.js |
| polar | 19490 | 1 | — | 0260-volume.js |
| regionExpr | 19493 | 6 | — | 0260-volume.js |
| regionNumeric | 19501 | 10 | — | 0260-volume.js |
| regionDigits | 19512 | 1 | — | 0260-volume.js |
| regionExact | 19518 | 1 | — | 0260-volume.js |
| regionIntegral | 19521 | 8 | — | 0260-volume.js |
| aboutValue | 19530 | 1 | — | 0260-volume.js |
| computeVolume | 19533 | 32 | — | 0260-volume.js |
| encOffer | 19568 | 9 | — | 0260-volume.js |
| computeSurface | 19579 | 71 | — | 0260-volume.js |
| encD | 19673 | 1 | — | 0260-volume.js |
| encGrid | 19675 | 5 | — | 0260-volume.js |
| encParts | 19681 | 22 | — | 0260-volume.js |
| encEdge | 19705 | 14 | — | 0260-volume.js |
| nearSimples | 19720 | 12 | — | 0260-volume.js |
| nearSimple | 19732 | 1 | — | 0260-volume.js |
| shiftSq | 19734 | 1 | — | 0260-volume.js |
| encValues | 19736 | 1 | — | 0260-volume.js |
| encRound | 19738 | 39 | — | 0260-volume.js |
| encRect | 19779 | 33 | — | 0260-volume.js |
| encSum | 19814 | 28 | — | 0260-volume.js |
| encNumeric | 19844 | 6 | — | 0260-volume.js |
| encText | 19851 | 12 | — | 0260-volume.js |
| encExpr | 19865 | 13 | — | 0260-volume.js |
| encIntegral | 19880 | 20 | — | 0260-volume.js |
| encRegion | 19903 | 34 | — | 0260-volume.js |
| computeEnclosed | 19938 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20028 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20029 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20042 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20054 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20075 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20077 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20177 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20250 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20267 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20267 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20269 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20277 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20292 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20300 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20306 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20341 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20351 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20363 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20447 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20453 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20462 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20541 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20543 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20552 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20577 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20608 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20674 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20694 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20707 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20718 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20719 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20725 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20783 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20784 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20784 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20785 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20786 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20787 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20788 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20825 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20839 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20840 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20846 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20870 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20879 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20914 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20921 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20924 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20931 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20949 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20956 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20984 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20990 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20991 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21181 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21194 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21244 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21252 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21268 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21302 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21320 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21321 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21328 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21334 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21346 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21351 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21366 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21385 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21406 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21456 | 10 | — | 0290-3d-plot-1.js |
| labText | 21467 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21470 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21471 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21482 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21497 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21502 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21521 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21536 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21565 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21567 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21569 | 1 | — | 0290-3d-plot-1.js |
| digits | 21571 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21581 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21585 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21592 | 29 | — | 0290-3d-plot-1.js |
| digText | 21622 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21631 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21633 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21635 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21639 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21651 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21731 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21740 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21756 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21763 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21936 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21963 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21992 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22013 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22025 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22038 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22051 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22109 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22112 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22141 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22219 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22250 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22291 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22336 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22343 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22349 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22358 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22363 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22369 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22370 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22371 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22375 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22376 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22377 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22385 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22437 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22461 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22518 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22548 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22581 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22605 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22612 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22671 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22678 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22889 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22908 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22951 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22954 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22955 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22957 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22961 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22967 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23082 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23131 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23151 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23286 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23299 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23356 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23477 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23642 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23685 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23886 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23907 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23909 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23920 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23939 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23970 | 1 | — | 0310-3d-plot-3.js |
| pp | 23972 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23975 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23982 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23992 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23999 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24037 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24077 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24085 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24092 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24122 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24124 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24131 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24148 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24162 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24237 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24352 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24422 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24451 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24504 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24529 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24588 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24600 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24852 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24856 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25643 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25656 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25677 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25708 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25928 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25929 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25931 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25940 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25941 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25943 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25946 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25947 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25953 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25964 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25965 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25978 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26011 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26025 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26045 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26068 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26092 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26112 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26129 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26134 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26140 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26154 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26155 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26172 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26198 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26212 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26236 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26249 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26276 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26820 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26826 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26830 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26831 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26832 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26838 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26857 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26915 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26919 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26925 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26933 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26946 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27151 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27208 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27211 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27214 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27215 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27216 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27242 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27249 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27261 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27270 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27290 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27313 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27319 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27323 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27342 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27380 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27424 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27458 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27460 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27461 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27467 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27469 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27481 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27494 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27506 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27517 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27536 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27549 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27571 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27578 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27590 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27595 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27640 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27668 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27683 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27731 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27979 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28004 | 14 | — | 0380-user-definitions.js |
| noteNames | 28019 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28038 | 8 | — | 0380-user-definitions.js |
| noArgument | 28047 | 1 | — | 0380-user-definitions.js |
| savedForm | 28049 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28054 | 30 | — | 0380-user-definitions.js |
| renameDef | 28088 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28099 | 5 | — | 0380-user-definitions.js |
| defsNow | 28137 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28143 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28159 | 1 | — | 0380-user-definitions.js |
| openDefs | 28160 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28315 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28323 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28342 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28370 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28380 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28381 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28390 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28401 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28411 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28455 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28476 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28488 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28501 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28514 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28515 | 28 | — | 0400-history-search-selection.js |
| selKey | 28548 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28549 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28573 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28598 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28606 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28635 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28642 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28656 | 15 | — | 0400-history-search-selection.js |
| selMore | 28671 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28744 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28749 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28761 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28762 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28778 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28787 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28817 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28831 | 7 | — | 0410-memory-keys.js |
| showMemory | 28838 | 11 | — | 0410-memory-keys.js |
| memOp | 28855 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28875 | 1 | — | 0410-memory-keys.js |
| memRecall | 28884 | 3 | — | 0410-memory-keys.js |
| memAdd | 28889 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28960 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28970 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28984 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29001 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29006 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29023 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29033 | 5 | — | 0420-what-is-new.js |
| CARDS | 29040 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29049 | 5 | — | 0420-what-is-new.js |
| closeNews | 29056 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29057 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29101 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29124 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29125 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29128 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29139 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29141 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29169 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29175 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29183 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29188 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29197 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29247 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29249 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29265 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29275 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29285 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29293 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29295 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29316 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29338 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29356 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29365 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29382 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29385 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29391 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29400 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29410 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29421 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29446 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29450 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29457 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29478 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29479 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29493 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29499 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29505 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29520 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29624 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29631 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29659 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29665 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29674 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29681 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29688 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29694 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29699 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29704 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29705 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29706 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29715 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29720 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29731 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29738 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29762 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29765 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29782 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29813 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29823 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29828 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29831 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29834 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29838 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29849 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29868 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30090 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30107 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30109 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30117 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30121 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30128 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30137 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30144 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30151 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30174 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30175 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30179 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30191 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30205 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30267 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30300 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30387 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30400 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30437 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30439 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30441 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30444 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30451 | 1 | — | 0440-everyday-calculations.js |
| grown | 30454 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30456 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30535 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30537 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30576 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30583 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30585 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30586 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30588 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30588 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30590 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30592 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30595 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30599 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30599 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30601 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30602 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30603 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30605 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30607 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30620 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30624 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30625 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30629 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30688 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30698 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30708 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30806 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30880 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30929 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31006 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31050 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31060 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31120 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31127 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31129 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31149 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31150 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31151 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31153 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31156 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31157 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31203 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31218 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31222 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31228 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31234 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31281 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31297 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31299 | 5 | — | 0460-statistics-1.js |
| statNum | 31305 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31320 | 5 | — | 0460-statistics-1.js |
| statVal | 31329 | 4 | — | 0460-statistics-1.js |
| statPlain | 31341 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31352 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31364 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31376 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31389 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31396 | 4 | — | 0460-statistics-1.js |
| statMedian | 31406 | 1 | — | 0460-statistics-1.js |
| statSum | 31410 | 5 | — | 0460-statistics-1.js |
| statOne | 31416 | 17 | — | 0460-statistics-1.js |
| allSame | 31436 | 1 | — | 0460-statistics-1.js |
| statLine | 31439 | 17 | — | 0460-statistics-1.js |
| statR2 | 31458 | 10 | — | 0460-statistics-1.js |
| statModels | 31469 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31586 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31600 | 1 | — | 0460-statistics-1.js |
| notePut | 31601 | 1 | — | 0460-statistics-1.js |
| noteSum | 31602 | 1 | — | 0460-statistics-1.js |
| cellPut | 31605 | 1 | — | 0460-statistics-1.js |
| cellSum | 31606 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31607 | 21 | — | 0460-statistics-1.js |
| slipKey | 31656 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31658 | 155 | — | 0460-statistics-1.js |
| importDecode | 31830 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31848 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31869 | 7 | — | 0460-statistics-1.js |
| importParse | 31877 | 33 | — | 0460-statistics-1.js |
| importFailText | 31910 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31924 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31939 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32015 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32039 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32045 | 2 | — | 0460-statistics-1.js |
| noteWord | 32049 | 1 | — | 0460-statistics-1.js |
| noteUses | 32051 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32065 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32755 | 9 | — | 0470-statistics-2.js |
| DISTS | 32765 | 7 | — | 0470-statistics-2.js |
| distCheck | 32774 | 7 | — | 0470-statistics-2.js |
| distPdf | 32782 | 14 | — | 0470-statistics-2.js |
| distMoments | 32817 | 7 | — | 0470-statistics-2.js |
| distRange | 32824 | 8 | — | 0470-statistics-2.js |
| distExpr | 32838 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32853 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32873 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32916 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32944 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32960 | 8 | — | 0470-statistics-2.js |
| tickNum | 32968 | 1 | — | 0470-statistics-2.js |
| binStep | 32972 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32983 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32985 | 1 | — | 0470-statistics-2.js |
| statsNow | 32991 | 1 | — | 0470-statistics-2.js |
| statsWith | 32998 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33010 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33033 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33047 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33801 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33807 | 5 | — | 0470-statistics-2.js |
| unitKind | 33825 | 1 | — | 0470-statistics-2.js |
| convUnits | 33828 | 1 | — | 0470-statistics-2.js |
| unitShort | 33830 | 1 | — | 0470-statistics-2.js |
| unitName | 33832 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33834 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33835 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33837 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33839 | 4 | — | 0470-statistics-2.js |
| plainText | 33849 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33851 | 6 | — | 0470-statistics-2.js |
| currencySign | 33858 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33865 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33871 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33873 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33876 | 1 | — | 0470-statistics-2.js |
| unitParts | 33878 | 13 | — | 0470-statistics-2.js |
| unitWords | 33892 | 1 | — | 0470-statistics-2.js |
| unitFind | 33894 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33916 | 33 | — | 0470-statistics-2.js |
| openConverter | 33951 | 5 | — | 0470-statistics-2.js |
| convertPane | 33963 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33970 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34432 | 6 | — | 0480-tools-1.js |
| toolTexts | 34443 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34456 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34465 | 4 | — | 0480-tools-1.js |
| toolMoment | 34474 | 1 | — | 0480-tools-1.js |
| toolCopy | 34475 | 1 | — | 0480-tools-1.js |
| toolKeep | 34476 | 1 | — | 0480-tools-1.js |
| toolMemo | 34478 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34479 | 1 | — | 0480-tools-1.js |
| itApi | 34480 | 8 | — | 0480-tools-1.js |
| loadCAD | 34489 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34495 | 4 | — | 0480-tools-1.js |
| cadApi | 34499 | 12 | — | 0480-tools-1.js |
| openCAD | 34511 | 4 | — | 0480-tools-1.js |
| pickCad | 34517 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34542 | 8 | — | 0480-tools-1.js |
| cadArrived | 34550 | 26 | — | 0480-tools-1.js |
| loadAR | 34577 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34580 | 4 | — | 0480-tools-1.js |
| arApi | 34586 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34593 | 3 | — | 0480-tools-1.js |
| loadTech | 34599 | 4 | — | 0480-tools-1.js |
| jsonOf | 34603 | 1 | — | 0480-tools-1.js |
| techApi | 34604 | 23 | — | 0480-tools-1.js |
| openTech | 34627 | 3 | — | 0480-tools-1.js |
| openToolLine | 34631 | 1 | — | 0480-tools-1.js |
| itKindOf | 34636 | 17 | — | 0480-tools-1.js |
| itWork | 34653 | 4 | — | 0480-tools-1.js |
| itPreview | 34658 | 8 | — | 0480-tools-1.js |
| itCommit | 34667 | 13 | — | 0480-tools-1.js |
| updateItBand | 34683 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34699 | 3 | — | 0480-tools-1.js |
| useTool | 34702 | 11 | — | 0480-tools-1.js |
| toolRow | 34713 | 5 | — | 0480-tools-1.js |
| openTools | 34718 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34786 | 2 | — | 0480-tools-1.js |
| PV | 34789 | 23 | — | 0480-tools-1.js |
| PHYS | 34814 | 146 | — | 0480-tools-1.js |
| typedSig | 34962 | 8 | — | 0480-tools-1.js |
| sigRound | 34974 | 17 | — | 0480-tools-1.js |
| unitShow | 34992 | 1 | — | 0480-tools-1.js |
| supNum | 34993 | 1 | — | 0480-tools-1.js |
| unitDim | 34996 | 8 | — | 0480-tools-1.js |
| closedExpr | 35007 | 1 | — | 0480-tools-1.js |
| physValue | 35008 | 16 | — | 0480-tools-1.js |
| physParse | 35025 | 6 | — | 0480-tools-1.js |
| physAsk | 35044 | 1 | — | 0480-tools-1.js |
| physGate | 35046 | 21 | — | 0480-tools-1.js |
| physSolve | 35067 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35119 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35316 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35317 | 1 | — | 0480-tools-1.js |
| prRng | 35320 | 5 | — | 0480-tools-1.js |
| prGcd | 35325 | 1 | — | 0480-tools-1.js |
| prQ | 35326 | 1 | — | 0480-tools-1.js |
| prQtext | 35327 | 1 | — | 0480-tools-1.js |
| prPoly | 35330 | 9 | — | 0480-tools-1.js |
| prMake | 35340 | 75 | — | 0480-tools-1.js |
| prSteps | 35416 | 1 | — | 0480-tools-1.js |
| prAsk | 35417 | 6 | — | 0480-tools-1.js |
| prAnswer | 35424 | 8 | — | 0480-tools-1.js |
| prParts | 35433 | 7 | — | 0480-tools-1.js |
| prJudge | 35441 | 23 | — | 0480-tools-1.js |
| prHint | 35465 | 11 | — | 0480-tools-1.js |
| prRedo | 35476 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35477 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35478 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35482 | 2 | — | 0480-tools-1.js |
| prIsIT | 35484 | 1 | — | 0480-tools-1.js |
| prSub | 35485 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35486 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35487 | 76 | — | 0480-tools-1.js |
| prAskIT | 35563 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35589 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35601 | 18 | — | 0480-tools-1.js |
| prHintIT | 35620 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35648 | 32 | — | 0480-tools-1.js |
| itGoName | 35796 | 6 | — | 0490-tools-2.js |
| itGo | 35802 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35807 | 23 | — | 0490-tools-2.js |
| openITIndex | 35830 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35844 | 13 | — | 0490-tools-2.js |
| prPrint | 35857 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35867 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35977 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36061 | 1 | — | 0490-tools-2.js |
| cardOf | 36070 | 1 | — | 0490-tools-2.js |
| levelName | 36071 | 1 | — | 0490-tools-2.js |
| openLearn | 36072 | 31 | — | 0490-tools-2.js |
| cardGraph | 36104 | 37 | — | 0490-tools-2.js |
| cardExample | 36145 | 18 | — | 0490-tools-2.js |
| cardSection | 36163 | 1 | — | 0490-tools-2.js |
| symLearned | 36180 | 1 | — | 0490-tools-2.js |
| symDictInto | 36181 | 25 | — | 0490-tools-2.js |
| symExample | 36210 | 7 | — | 0490-tools-2.js |
| symSlider | 36218 | 28 | — | 0490-tools-2.js |
| openSymCard | 36247 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36274 | 33 | — | 0490-tools-2.js |
| openCard | 36308 | 34 | — | 0490-tools-2.js |
| autoArgs | 36343 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36344 | 27 | — | 0490-tools-2.js |
| keyWhere | 36375 | 8 | — | 0490-tools-2.js |
| howShown | 36383 | 1 | — | 0490-tools-2.js |
| howGo | 36384 | 1 | — | 0490-tools-2.js |
| howRow | 36385 | 9 | — | 0490-tools-2.js |
| cardForLine | 36395 | 24 | — | 0490-tools-2.js |
| cardKeys | 36420 | 1 | — | 0490-tools-2.js |
| cardHow | 36425 | 7 | — | 0490-tools-2.js |
| lsE | 36433 | 1 | — | 0490-tools-2.js |
| lsS | 36434 | 1 | — | 0490-tools-2.js |
| ownText | 36436 | 1 | — | 0490-tools-2.js |
| lessonFill | 36447 | 10 | — | 0490-tools-2.js |
| prHow | 36459 | 1 | — | 0490-tools-2.js |
| unitSheet | 36462 | 10 | — | 0490-tools-2.js |
| newestLine | 36475 | 1 | — | 0490-tools-2.js |
| openToolId | 36476 | 1 | — | 0490-tools-2.js |
| open3dTry | 36477 | 7 | — | 0490-tools-2.js |
| needLine | 36484 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36485 | 36 | — | 0490-tools-2.js |
| openAppCard | 36521 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36540 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36545 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36553 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36565 | 8 | — | 0500-lists.js |
| openLists | 36573 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36597 | 2 | — | 0510-result-actions.js |
| copyActs | 36599 | 1 | — | 0510-result-actions.js |
| valueSheet | 36600 | 6 | — | 0510-result-actions.js |
| resultSheet | 36614 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36627 | 7 | — | 0510-result-actions.js |
| keepResult | 36642 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36652 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36828 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37036 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37078 | 1 | — | 0520-settings.js |
| updateChips | 37079 | 12 | — | 0520-settings.js |
| fitBar | 37099 | 6 | — | 0520-settings.js |
| fitEntry | 37124 | 28 | — | 0520-settings.js |
| fieldInSight | 37154 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37164 | 10 | — | 0520-settings.js |
| precisionOther | 37175 | 6 | — | 0520-settings.js |
| cycle | 37181 | 7 | — | 0520-settings.js |
| quickNow | 37192 | 1 | — | 0520-settings.js |
| quickSheet | 37193 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37215 | 6 | — | 0520-settings.js |
| saveSettings | 37226 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37244 | 5 | — | 0530-about.js |
| shareApp | 37250 | 6 | — | 0530-about.js |
| sendFeedback | 37258 | 9 | — | 0530-about.js |
| openAbout | 37267 | 53 | — | 0530-about.js |
| loadLicenses | 37321 | 10 | — | 0530-about.js |
| openLicenses | 37331 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37360 | 1 | — | 0540-pro.js |
| proPrompt | 37366 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37403 | 5 | — | 0540-pro.js |
| openTerms | 37411 | 1 | — | 0540-pro.js |
| cautionLine | 37417 | 4 | — | 0540-pro.js |
| joinSentences | 37422 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37427 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37439 | 1 | — | 0540-pro.js |
| PRO_LINE | 37441 | 24 | — | 0540-pro.js |
| PRO_INFO | 37466 | 32 | — | 0540-pro.js |
| proFeatures | 37502 | 7 | — | 0540-pro.js |
| proIco | 37532 | 6 | — | 0540-pro.js |
| freeFeatures | 37539 | 6 | — | 0540-pro.js |
| openPro | 37545 | 7 | — | 0540-pro.js |
| proStrip | 37556 | 18 | — | 0540-pro.js |
| fillPro | 37574 | 78 | — | 0540-pro.js |
| buyPro | 37652 | 4 | — | 0540-pro.js |
| restorePro | 37656 | 5 | — | 0540-pro.js |
| proChanged | 37662 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37678 | 30 | — | 0550-export.js |
| plainNumber | 37713 | 4 | — | 0550-export.js |
| clearHistImport | 37725 | 4 | histImport | 0550-export.js |
| importHistory | 37729 | 6 | histImport | 0550-export.js |
| csvContext | 37750 | 6 | — | 0550-export.js |
| readContext | 37756 | 13 | — | 0550-export.js |
| mapSnapshot | 37769 | 1 | — | 0550-export.js |
| fitFormOk | 37774 | 1 | — | 0550-export.js |
| histArith | 37775 | 1 | — | 0550-export.js |
| histValueOk | 37776 | 1 | — | 0550-export.js |
| saysExact | 37779 | 1 | — | 0550-export.js |
| keptValueOk | 37780 | 1 | — | 0550-export.js |
| histDec | 37788 | 1 | — | 0550-export.js |
| histKindCell | 37796 | 1 | — | 0550-export.js |
| histValueCell | 37804 | 1 | — | 0550-export.js |
| histSolFits | 37807 | 9 | — | 0550-export.js |
| histValueFits | 37819 | 21 | — | 0550-export.js |
| histToolFromFile | 37844 | 15 | — | 0550-export.js |
| exprForm | 37863 | 1 | — | 0550-export.js |
| histKeyExpr | 37864 | 1 | — | 0550-export.js |
| histFromComma | 37866 | 7 | — | 0550-export.js |
| histFromFile | 37877 | 6 | — | 0550-export.js |
| histExprFromFile | 37886 | 4 | — | 0550-export.js |
| histMinute | 37892 | 1 | — | 0550-export.js |
| histFileSame | 37905 | 23 | — | 0550-export.js |
| histAnswerKey | 37931 | 6 | — | 0550-export.js |
| histSameLine | 37940 | 2 | — | 0550-export.js |
| renumberRead | 37946 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37961 | 6 | — | 0550-export.js |
| parseHistoryFile | 37968 | 98 | — | 0550-export.js |
| histCsvKey | 38091 | 1 | — | 0550-export.js |
| readHistoryFile | 38100 | 85 | histPinned | 0550-export.js |
| historyFileText | 38189 | 1 | — | 0550-export.js |
| exportHistory | 38192 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38216 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38221 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38229 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38239 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38245 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38254 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38272 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38302 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38325 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38337 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38348 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38386 | 7 | — | 0570-back-pause.js |
| resetKeys | 38397 | 5 | — | 0570-back-pause.js |
| resetSheet | 38402 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38427 | 12 | — | 0570-back-pause.js |
| undoReady | 38441 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38445 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38447 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38450 | 7 | — | 0570-back-pause.js |
| resetAll | 38457 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38487 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38496 | 23 | — | 0570-back-pause.js |
| defsOf | 38519 | 1 | — | 0570-back-pause.js |
| namesGone | 38521 | 10 | — | 0570-back-pause.js |
| putBackLater | 38534 | 7 | — | 0570-back-pause.js |
| lostSheet | 38543 | 10 | — | 0570-back-pause.js |
| resetUndo | 38553 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38614 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38623 | 4 | — | 0570-back-pause.js |
| plainObj | 38627 | 1 | — | 0570-back-pause.js |
| keptInner | 38629 | 1 | — | 0570-back-pause.js |
| nameOk | 38631 | 1 | — | 0570-back-pause.js |
| textOk | 38632 | 1 | — | 0570-back-pause.js |
| defVarOk | 38633 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38634 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38637 | 2 | — | 0570-back-pause.js |
| backupValue | 38640 | 57 | — | 0570-back-pause.js |
| backupCheck | 38700 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38749 | 4 | — | 0570-back-pause.js |
| utf8Size | 38774 | 10 | — | 0570-back-pause.js |
| megabytes | 38784 | 1 | — | 0570-back-pause.js |
| groupedInt | 38785 | 1 | — | 0570-back-pause.js |
| backupOver | 38787 | 35 | — | 0570-back-pause.js |
| backupData | 38823 | 24 | — | 0570-back-pause.js |
| backupExport | 38847 | 31 | — | 0570-back-pause.js |
| backupSaved | 38879 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38893 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38911 | 13 | — | 0570-back-pause.js |
| backupArrived | 38925 | 7 | — | 0570-back-pause.js |
| backupSheet | 38933 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38963 | 1 | — | 0570-back-pause.js |
| defineEach | 38965 | 13 | — | 0570-back-pause.js |
| backupApply | 38978 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39029 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39030 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39063 | 3 | — | 0580-boot.js |
| activeSkin | 39066 | 1 | — | 0580-boot.js |
| skinFace | 39068 | 6 | — | 0580-boot.js |
| openSettingAt | 39075 | 8 | — | 0580-boot.js |
| openThemes | 39084 | 5 | — | 0580-boot.js |
| closeSkinTip | 39094 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39095 | 21 | skinTip | 0580-boot.js |
| tellBars | 39119 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39129 | 7 | — | 0580-boot.js |
| addKeyHint | 39137 | 4 | — | 0580-boot.js |
| syncKeyHints | 39141 | 6 | — | 0580-boot.js |
| fitKeyHints | 39149 | 13 | — | 0580-boot.js |
| applyTheme | 39163 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39194 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39219 | 19 | — | 0580-boot.js |
| chooseLanguage | 39241 | 5 | — | 0580-boot.js |
| langAutoLabel | 39247 | 5 | — | 0580-boot.js |
| langAutoNote | 39252 | 1 | — | 0580-boot.js |
| setLanguage | 39253 | 25 | — | 0580-boot.js |
| laterScript | 39306 | 19 | — | 0580-boot.js |
| holdTaps | 39327 | 18 | — | 0580-boot.js |
| readKatex | 39346 | 19 | — | 0580-boot.js |
| afterStart | 39366 | 1 | — | 0580-boot.js |
| boot | 39367 | 33 | — | 0580-boot.js |
| startEngine | 39402 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39404 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39449 | 7 | — | 0580-boot.js |
