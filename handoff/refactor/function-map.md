# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,462、ページの関数の一番上の関数 1,810、共有の変数（let）123。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24851 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33041 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32059 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26271 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5821 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 33964 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24595 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27726 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29862 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 14921 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36822 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18303 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 26941 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23680 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9801 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 20986 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35113 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22673 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21758 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18526 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12325 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23472 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31652 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28155 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19090 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34808 | 146 | tools | 0480-tools-1.js |
| revShells | 17782 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18046 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5117 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15625 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12495 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1921 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2916 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1742 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11543 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1928 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2421 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28336 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8916 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2883 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28449 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 31931 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1925 | 58 | 2 | keepLine, releaseKept |
| histSel | 1902 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1930 | 8 | 2 | liveCell, liveCellOff |
| page | 2212 | 8 | 2 | setPage, settingsChanged |
| sugData | 13663 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1904 | 5 | 2 | memAdd, memOp |
| backupTip | 39022 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1902 | 4 | 2 | closeNews, showNews |
| fromBand | 1931 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5743 | 4 | 2 | commit, commitWork |
| stopping | 5743 | 4 | 2 | commit, commitWork |
| ansLater | 581 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39087 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1902 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1930 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2001 | 2 | 2 | autoFold, foldKeys |
| refitT | 895 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 979 | 1 | 2 | openSettings, saveSettings |
| livePending | 1929 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3650 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5743 | 1 | 2 | commitWork, startEngine |
| nextOpts | 12984 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13663 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37716 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38330 | 1 | 2 | fileSaved, saveText |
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
| digitsSeen | 29278 | 4 | 1 | digitsMark |
| histReveal | 1934 | 3 | 1 | revealHistLine |
| pinch | 2061 | 3 | 1 | bindPinch |
| engineName | 37228 | 3 | 1 | startEngine |
| ansFromPage | 591 | 2 | 1 | setAnsFromPage |
| liveRes | 1929 | 2 | 1 | showPreview |
| progEl | 2593 | 2 | 1 | progBand |
| rpnEl | 2793 | 2 | 1 | rpnPaint |
| previewTimer | 3650 | 2 | 1 | exprChanged |
| busyTimer | 5743 | 2 | 1 | commitWork |
| flashTimer | 6114 | 2 | 1 | flashRecorded |
| iRad | 16036 | 2 | 1 | computeCurveSolid |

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
| drawOlderLater | 8956 | 4 | — | 0120-giac-3.js |
| drawOlder | 8960 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8975 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8979 | 12 | — | 0120-giac-3.js |
| historyItem | 8992 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9055 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9081 | 16 | — | 0120-giac-3.js |
| oneItems | 9104 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9105 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9106 | 11 | — | 0120-giac-3.js |
| oneLines | 9117 | 14 | — | 0120-giac-3.js |
| edgeFade | 9133 | 6 | — | 0120-giac-3.js |
| fadeSel | 9143 | 1 | — | 0120-giac-3.js |
| fadesIn | 9144 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9157 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9169 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9200 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9252 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9253 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9261 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9296 | 1 | — | 0120-giac-3.js |
| historyMenu | 9297 | 93 | — | 0120-giac-3.js |
| functionOfX | 9393 | 8 | — | 0120-giac-3.js |
| outerParens | 9402 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9421 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9480 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9490 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9500 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 9513 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9518 | 11 | — | 0130-next-steps-and-details-1.js |
| formSays | 9530 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9532 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9545 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9548 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9568 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9574 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9575 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9582 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9612 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9613 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9617 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9635 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9753 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9801 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9992 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10054 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10089 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10110 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11224 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11238 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11241 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11247 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11248 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11265 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11269 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11270 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11282 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11292 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11354 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11394 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11527 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11569 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11576 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11577 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11589 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11590 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11591 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11592 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11598 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11624 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11638 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11645 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11661 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11730 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11772 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11781 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11790 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11799 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11809 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11825 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11833 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11839 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11855 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11860 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11872 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11873 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11875 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11878 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11884 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11897 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11898 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11900 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 11907 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 11928 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11939 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 11950 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 11971 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 11981 | 6 | — | 0150-a-line-of-the.js |
| memValue | 11991 | 6 | — | 0150-a-line-of-the.js |
| memPut | 11998 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12006 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12007 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12056 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12060 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12070 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12119 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12137 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12138 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12139 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12140 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12143 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12148 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12155 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12158 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12171 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12173 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12184 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12192 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12220 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12222 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12236 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12252 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12286 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12300 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12307 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12308 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12320 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12325 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12487 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12497 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12515 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12524 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12545 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12551 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12572 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12578 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12588 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12603 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12635 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12640 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12679 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12709 | 4 | — | 0150-a-line-of-the.js |
| layers | 12713 | 17 | — | 0150-a-line-of-the.js |
| panel | 12732 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12777 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12852 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12860 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12877 | 50 | — | 0150-a-line-of-the.js |
| openRates | 12928 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 12958 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 12985 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 12990 | 14 | — | 0160-examples.js |
| runStarter | 13004 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13014 | 1 | — | 0160-examples.js |
| useExample | 13156 | 4 | — | 0160-examples.js |
| openExamples | 13160 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13196 | 8 | — | 0170-catalogs.js |
| readCatalog | 13211 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13277 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13285 | 7 | — | 0170-catalogs.js |
| catName | 13333 | 1 | — | 0170-catalogs.js |
| openCatalog | 13503 | 67 | — | 0170-catalogs.js |
| localName | 13575 | 8 | — | 0170-catalogs.js |
| catalogRow | 13583 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13623 | 6 | — | 0170-catalogs.js |
| argSep | 13631 | 1 | — | 0170-catalogs.js |
| syntaxText | 13632 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13643 | 4 | — | 0170-catalogs.js |
| useItem | 13647 | 5 | — | 0170-catalogs.js |
| unitText | 13690 | 5 | — | 0170-catalogs.js |
| loadSugData | 13695 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13702 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13730 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13746 | 15 | — | 0170-catalogs.js |
| unitsIn | 13763 | 14 | — | 0170-catalogs.js |
| unitNote | 13777 | 1 | — | 0170-catalogs.js |
| conversionChips | 13815 | 13 | — | 0170-catalogs.js |
| nameChips | 13830 | 40 | — | 0170-catalogs.js |
| unitCategory | 13871 | 4 | — | 0170-catalogs.js |
| showSuggest | 13875 | 11 | — | 0170-catalogs.js |
| applySuggest | 13887 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 13914 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 13956 | 62 | — | 0170-catalogs.js |
| argContext | 14024 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14042 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14079 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14111 | 1 | — | 0180-plot.js |
| topParts | 14113 | 12 | — | 0180-plot.js |
| topEquals | 14126 | 9 | — | 0180-plot.js |
| polarText | 14136 | 1 | — | 0180-plot.js |
| lineItems | 14138 | 28 | — | 0180-plot.js |
| equal2dKey | 14170 | 1 | — | 0180-plot.js |
| equal2dFor | 14171 | 9 | — | 0180-plot.js |
| plotItems | 14180 | 7 | — | 0180-plot.js |
| itemDefines | 14190 | 1 | — | 0180-plot.js |
| boxKind | 14205 | 1 | — | 0180-plot.js |
| tRange | 14207 | 1 | — | 0180-plot.js |
| sampleCurve | 14209 | 28 | — | 0180-plot.js |
| marchCells | 14239 | 48 | — | 0180-plot.js |
| gridAxis | 14287 | 1 | — | 0180-plot.js |
| computeImplicit | 14289 | 50 | — | 0180-plot.js |
| implicitWindow | 14340 | 8 | — | 0180-plot.js |
| shownExpr | 14351 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14363 | 1 | — | 0190-sliders.js |
| fkLetters | 14366 | 4 | — | 0190-sliders.js |
| sliderLetters | 14370 | 10 | — | 0190-sliders.js |
| withSliders | 14381 | 4 | — | 0190-sliders.js |
| sliderOf | 14388 | 9 | — | 0190-sliders.js |
| sliderSet | 14397 | 5 | — | 0190-sliders.js |
| sliderValues | 14402 | 5 | — | 0190-sliders.js |
| sliderShown | 14407 | 1 | — | 0190-sliders.js |
| sliderBox | 14410 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14538 | 22 | — | 0190-sliders.js |
| sliderGif | 14562 | 39 | — | 0190-sliders.js |
| frameWithBand | 14602 | 12 | — | 0190-sliders.js |
| closedCurve | 14616 | 6 | — | 0190-sliders.js |
| selfCrossings | 14628 | 35 | — | 0190-sliders.js |
| crossesItself | 14663 | 40 | — | 0190-sliders.js |
| polarCover | 14712 | 42 | — | 0190-sliders.js |
| overlapShare | 14754 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14794 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14825 | 1 | — | 0190-sliders.js |
| curveValue | 14826 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14847 | 23 | — | 0190-sliders.js |
| computeCurves | 14870 | 12 | — | 0190-sliders.js |
| curvesBox | 14883 | 8 | — | 0190-sliders.js |
| drawCurves | 14891 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 14911 | 10 | — | 0190-sliders.js |
| openPlot | 14921 | 213 | — | 0190-sliders.js |
| openPlotWith | 15142 | 30 | — | 0190-sliders.js |
| askEngine | 15177 | 4 | — | 0190-sliders.js |
| askNumber | 15186 | 4 | — | 0190-sliders.js |
| askText | 15192 | 1 | — | 0190-sliders.js |
| withoutC | 15196 | 8 | — | 0190-sliders.js |
| applyPending | 15205 | 45 | — | 0190-sliders.js |
| compute | 15250 | 98 | — | 0190-sliders.js |
| autoView | 15348 | 50 | — | 0190-sliders.js |
| ctlRoom | 15399 | 4 | — | 0190-sliders.js |
| withoutRoom | 15404 | 5 | — | 0190-sliders.js |
| gifRoom | 15410 | 5 | — | 0190-sliders.js |
| niceStep | 15415 | 6 | — | 0190-sliders.js |
| fmt | 15422 | 7 | — | 0190-sliders.js |
| gridValues | 15431 | 8 | — | 0190-sliders.js |
| viewOk | 15440 | 4 | — | 0190-sliders.js |
| draw | 15444 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15555 | 27 | — | 0190-sliders.js |
| shortValue | 15584 | 10 | — | 0190-sliders.js |
| zoom | 15594 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15625 | 134 | — | 0190-sliders.js |
| showPoint | 15759 | 22 | — | 0190-sliders.js |
| setItems | 15782 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15814 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15862 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15863 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15868 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15884 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15888 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15889 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 15904 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 15933 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 15947 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 15972 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16034 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16039 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16040 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16042 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16046 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16058 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16072 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16078 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16087 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16113 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16131 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16155 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16167 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16176 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16179 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16181 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16189 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16209 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16232 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16240 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16242 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16256 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16282 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16284 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16290 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16312 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16314 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16334 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16357 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16363 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16370 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16392 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16423 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16429 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16439 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16471 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16491 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16493 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16503 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16521 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16529 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16536 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16553 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16565 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16578 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16580 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16585 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16591 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16592 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16594 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16595 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16602 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16612 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16620 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16672 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16693 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16698 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16706 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16721 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16753 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16822 | 65 | — | 0230-area.js |
| syncAreaBox | 16888 | 8 | — | 0230-area.js |
| setAreaOpen | 16898 | 11 | — | 0230-area.js |
| revToggled | 16911 | 11 | — | 0230-area.js |
| revFailed | 16930 | 6 | — | 0230-area.js |
| revLit | 16936 | 1 | — | 0230-area.js |
| revTo3d | 16937 | 25 | — | 0230-area.js |
| revHint | 16964 | 13 | — | 0230-area.js |
| revReady | 16979 | 7 | — | 0230-area.js |
| buildShapes | 16990 | 27 | — | 0230-area.js |
| buildShapes2d | 17017 | 1 | — | 0230-area.js |
| drawShape2d | 17020 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17032 | 23 | — | 0230-area.js |
| areaG | 17055 | 1 | — | 0230-area.js |
| areaTyped | 17059 | 1 | — | 0230-area.js |
| areaPairChanged | 17060 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17132 | 16 | — | 0230-area.js |
| findCrossings | 17152 | 44 | — | 0230-area.js |
| crossingsOver | 17199 | 12 | — | 0230-area.js |
| short | 17212 | 1 | — | 0230-area.js |
| splitRoots | 17214 | 8 | — | 0230-area.js |
| computeArea | 17225 | 12 | — | 0230-area.js |
| areaNotDrawn | 17238 | 10 | — | 0230-area.js |
| areaKey | 17249 | 4 | — | 0230-area.js |
| showAreaMode | 17253 | 7 | — | 0230-area.js |
| setAreaMode | 17260 | 11 | — | 0230-area.js |
| revealArea | 17272 | 9 | — | 0230-area.js |
| computeAreaOnly | 17282 | 95 | — | 0230-area.js |
| seriesY | 17379 | 11 | — | 0230-area.js |
| drawArea | 17390 | 88 | — | 0230-area.js |
| fmtK | 17479 | 5 | — | 0230-area.js |
| revState | 17485 | 4 | — | 0230-area.js |
| revUndoable | 17489 | 12 | — | 0230-area.js |
| revRestore | 17501 | 7 | — | 0230-area.js |
| revOpen | 17509 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17528 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17529 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17531 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17536 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17548 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17551 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17564 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17579 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17628 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17635 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17642 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17653 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17676 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17697 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17711 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17721 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17725 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17780 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17782 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 17928 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 17955 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18046 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18192 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18224 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18237 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18253 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18254 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18256 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18268 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18281 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18288 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18292 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18303 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18509 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18526 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18692 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18710 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18713 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18737 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18757 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18764 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18789 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18802 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18868 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 18981 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19016 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19029 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19059 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19081 | 1 | — | 0260-volume.js |
| shapeTo3d | 19083 | 7 | — | 0260-volume.js |
| buildVolume3d | 19090 | 146 | — | 0260-volume.js |
| volumeAuto | 19238 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19250 | 7 | — | 0260-volume.js |
| drawSphere | 19259 | 26 | — | 0260-volume.js |
| clearVolume | 19286 | 8 | — | 0260-volume.js |
| setVolumeShade | 19296 | 15 | — | 0260-volume.js |
| solidNow | 19319 | 7 | — | 0260-volume.js |
| showSolidValues | 19326 | 17 | — | 0260-volume.js |
| solidRefresh | 19344 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19349 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19356 | 30 | — | 0260-volume.js |
| volumeSetup | 19387 | 10 | — | 0260-volume.js |
| realRegion | 19407 | 10 | — | 0260-volume.js |
| findRealRegion | 19417 | 58 | — | 0260-volume.js |
| signChanges | 19476 | 9 | — | 0260-volume.js |
| polar | 19485 | 1 | — | 0260-volume.js |
| regionExpr | 19488 | 6 | — | 0260-volume.js |
| regionNumeric | 19496 | 10 | — | 0260-volume.js |
| regionDigits | 19507 | 1 | — | 0260-volume.js |
| regionExact | 19513 | 1 | — | 0260-volume.js |
| regionIntegral | 19516 | 8 | — | 0260-volume.js |
| aboutValue | 19525 | 1 | — | 0260-volume.js |
| computeVolume | 19528 | 32 | — | 0260-volume.js |
| encOffer | 19563 | 9 | — | 0260-volume.js |
| computeSurface | 19574 | 71 | — | 0260-volume.js |
| encD | 19668 | 1 | — | 0260-volume.js |
| encGrid | 19670 | 5 | — | 0260-volume.js |
| encParts | 19676 | 22 | — | 0260-volume.js |
| encEdge | 19700 | 14 | — | 0260-volume.js |
| nearSimples | 19715 | 12 | — | 0260-volume.js |
| nearSimple | 19727 | 1 | — | 0260-volume.js |
| shiftSq | 19729 | 1 | — | 0260-volume.js |
| encValues | 19731 | 1 | — | 0260-volume.js |
| encRound | 19733 | 39 | — | 0260-volume.js |
| encRect | 19774 | 33 | — | 0260-volume.js |
| encSum | 19809 | 28 | — | 0260-volume.js |
| encNumeric | 19839 | 6 | — | 0260-volume.js |
| encText | 19846 | 12 | — | 0260-volume.js |
| encExpr | 19860 | 13 | — | 0260-volume.js |
| encIntegral | 19875 | 20 | — | 0260-volume.js |
| encRegion | 19898 | 34 | — | 0260-volume.js |
| computeEnclosed | 19933 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20023 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20024 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20037 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20049 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20070 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20072 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20172 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20245 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20262 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20262 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20264 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20272 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20287 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20295 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20301 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20336 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20346 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20358 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20442 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20448 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20457 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20536 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20538 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20547 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20572 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20603 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20669 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20689 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20702 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20713 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20714 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20720 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20778 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20779 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20779 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20780 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20781 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20782 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20783 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20820 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20834 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20835 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20841 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20865 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20874 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 20909 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 20916 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 20919 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 20926 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 20944 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 20951 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 20979 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 20985 | 1 | — | 0290-3d-plot-1.js |
| build3d | 20986 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21176 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21189 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21239 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21247 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21263 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21297 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21315 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21316 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21323 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21329 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21341 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21346 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21361 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21380 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21401 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21451 | 10 | — | 0290-3d-plot-1.js |
| labText | 21462 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21465 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21466 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21477 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21492 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21497 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21516 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21531 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21560 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21562 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21564 | 1 | — | 0290-3d-plot-1.js |
| digits | 21566 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21576 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21580 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21587 | 29 | — | 0290-3d-plot-1.js |
| digText | 21617 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21626 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21628 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21630 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21634 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21646 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21726 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21735 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21751 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21758 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 21931 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 21958 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 21987 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22008 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22020 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22033 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22046 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22104 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22107 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22136 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22214 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22245 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22286 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22331 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22338 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22344 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22353 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22358 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22364 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22365 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22366 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22370 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22371 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22372 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22380 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22432 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22456 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22513 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22543 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22576 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22600 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22607 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22666 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22673 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22884 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 22903 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 22946 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 22949 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 22950 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 22952 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 22956 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 22962 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23077 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23126 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23146 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23281 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23294 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23351 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23472 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23637 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23680 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23881 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 23902 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 23904 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 23915 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 23934 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 23965 | 1 | — | 0310-3d-plot-3.js |
| pp | 23967 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 23970 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 23977 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 23987 | 5 | — | 0310-3d-plot-3.js |
| earClip | 23994 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24032 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24072 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24080 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24087 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24117 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24119 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24126 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24143 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24157 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24232 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24347 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24417 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24446 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24499 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24524 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24583 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24595 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24847 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24851 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25638 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25651 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25672 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25703 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 25923 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 25924 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 25926 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 25935 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 25936 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 25938 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 25941 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 25942 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 25948 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 25959 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 25960 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 25973 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26006 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26020 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26040 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26063 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26087 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26107 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26124 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26129 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26135 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26149 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26150 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26167 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26193 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26207 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26231 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26244 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26271 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26815 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26821 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26825 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26826 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26827 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26833 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26852 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 26910 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 26914 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 26920 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 26928 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 26941 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27146 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27203 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27206 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27209 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27210 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27211 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27237 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27244 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27256 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27265 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27285 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27308 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27314 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27318 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27337 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27375 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27419 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27453 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27455 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27456 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27462 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27464 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27476 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27489 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27501 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27512 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27531 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27544 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27566 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27573 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27585 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27590 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27635 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27663 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27678 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27726 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 27974 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 27999 | 14 | — | 0380-user-definitions.js |
| noteNames | 28014 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28033 | 8 | — | 0380-user-definitions.js |
| noArgument | 28042 | 1 | — | 0380-user-definitions.js |
| savedForm | 28044 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28049 | 30 | — | 0380-user-definitions.js |
| renameDef | 28083 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28094 | 5 | — | 0380-user-definitions.js |
| defsNow | 28132 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28138 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28154 | 1 | — | 0380-user-definitions.js |
| openDefs | 28155 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28310 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28318 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28337 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28365 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28375 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28376 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28385 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28396 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28406 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28450 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28471 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28483 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28496 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28509 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28510 | 28 | — | 0400-history-search-selection.js |
| selKey | 28543 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28544 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28568 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28593 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28601 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28630 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28637 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28651 | 15 | — | 0400-history-search-selection.js |
| selMore | 28666 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28739 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28744 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28756 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28757 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28773 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28782 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28812 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28826 | 7 | — | 0410-memory-keys.js |
| showMemory | 28833 | 11 | — | 0410-memory-keys.js |
| memOp | 28850 | 18 | memory | 0410-memory-keys.js |
| unitNow | 28869 | 1 | — | 0410-memory-keys.js |
| memRecall | 28878 | 3 | — | 0410-memory-keys.js |
| memAdd | 28883 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 28954 | 10 | — | 0420-what-is-new.js |
| NEWS_231 | 28964 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 28978 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 28995 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29000 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29017 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29027 | 5 | — | 0420-what-is-new.js |
| CARDS | 29034 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29043 | 5 | — | 0420-what-is-new.js |
| closeNews | 29050 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29051 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29095 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29118 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29119 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29122 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29133 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29135 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29163 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29169 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29177 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29182 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29191 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29241 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29243 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29259 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29269 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29279 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29287 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29289 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29310 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29332 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29350 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29359 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29376 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29379 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29385 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29394 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29404 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29415 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29440 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29444 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29451 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29472 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29473 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29487 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29493 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29499 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29514 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29618 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29625 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29653 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29659 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29668 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29675 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29682 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29688 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29693 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29698 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29699 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29700 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29709 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29714 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29725 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29732 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29756 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29759 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29776 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29807 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29817 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29822 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29825 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29828 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29832 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29843 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29862 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30084 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30101 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30103 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30111 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30115 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30122 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30131 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30138 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30145 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30168 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30169 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30173 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30185 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30199 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30261 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30294 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30381 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 30394 | 32 | — | 0440-everyday-calculations.js |
| fxOf | 30431 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30433 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30435 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30438 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30445 | 1 | — | 0440-everyday-calculations.js |
| grown | 30448 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30450 | 76 | — | 0440-everyday-calculations.js |
| yearLabel | 30529 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30531 | 33 | — | 0440-everyday-calculations.js |
| investLine | 30570 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30577 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30579 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30580 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30582 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30582 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30584 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30586 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30589 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30593 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30593 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30595 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30596 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30597 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30599 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30601 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30614 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30618 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30619 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30623 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30682 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30692 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30702 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30800 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30874 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 30923 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31000 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31044 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31054 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31114 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31121 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31123 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31143 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31144 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31145 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31147 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31150 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31151 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31197 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31212 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31216 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31222 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31228 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31275 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31291 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31293 | 5 | — | 0460-statistics-1.js |
| statNum | 31299 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31314 | 5 | — | 0460-statistics-1.js |
| statVal | 31323 | 4 | — | 0460-statistics-1.js |
| statPlain | 31335 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31346 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31358 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31370 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31383 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31390 | 4 | — | 0460-statistics-1.js |
| statMedian | 31400 | 1 | — | 0460-statistics-1.js |
| statSum | 31404 | 5 | — | 0460-statistics-1.js |
| statOne | 31410 | 17 | — | 0460-statistics-1.js |
| allSame | 31430 | 1 | — | 0460-statistics-1.js |
| statLine | 31433 | 17 | — | 0460-statistics-1.js |
| statR2 | 31452 | 10 | — | 0460-statistics-1.js |
| statModels | 31463 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31580 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31594 | 1 | — | 0460-statistics-1.js |
| notePut | 31595 | 1 | — | 0460-statistics-1.js |
| noteSum | 31596 | 1 | — | 0460-statistics-1.js |
| cellPut | 31599 | 1 | — | 0460-statistics-1.js |
| cellSum | 31600 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31601 | 21 | — | 0460-statistics-1.js |
| slipKey | 31650 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31652 | 155 | — | 0460-statistics-1.js |
| importDecode | 31824 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31842 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31863 | 7 | — | 0460-statistics-1.js |
| importParse | 31871 | 33 | — | 0460-statistics-1.js |
| importFailText | 31904 | 12 | — | 0460-statistics-1.js |
| messageSheet | 31918 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 31933 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32009 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32033 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32039 | 2 | — | 0460-statistics-1.js |
| noteWord | 32043 | 1 | — | 0460-statistics-1.js |
| noteUses | 32045 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32059 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32749 | 9 | — | 0470-statistics-2.js |
| DISTS | 32759 | 7 | — | 0470-statistics-2.js |
| distCheck | 32768 | 7 | — | 0470-statistics-2.js |
| distPdf | 32776 | 14 | — | 0470-statistics-2.js |
| distMoments | 32811 | 7 | — | 0470-statistics-2.js |
| distRange | 32818 | 8 | — | 0470-statistics-2.js |
| distExpr | 32832 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32847 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32867 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 32910 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 32938 | 15 | — | 0470-statistics-2.js |
| niceTicks | 32954 | 8 | — | 0470-statistics-2.js |
| tickNum | 32962 | 1 | — | 0470-statistics-2.js |
| binStep | 32966 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 32977 | 1 | — | 0470-statistics-2.js |
| fitLocked | 32979 | 1 | — | 0470-statistics-2.js |
| statsNow | 32985 | 1 | — | 0470-statistics-2.js |
| statsWith | 32992 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33004 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33027 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33041 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33795 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33801 | 5 | — | 0470-statistics-2.js |
| unitKind | 33819 | 1 | — | 0470-statistics-2.js |
| convUnits | 33822 | 1 | — | 0470-statistics-2.js |
| unitShort | 33824 | 1 | — | 0470-statistics-2.js |
| unitName | 33826 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33828 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33829 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33831 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33833 | 4 | — | 0470-statistics-2.js |
| plainText | 33843 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33845 | 6 | — | 0470-statistics-2.js |
| currencySign | 33852 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33859 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33865 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33867 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33870 | 1 | — | 0470-statistics-2.js |
| unitParts | 33872 | 13 | — | 0470-statistics-2.js |
| unitWords | 33886 | 1 | — | 0470-statistics-2.js |
| unitFind | 33888 | 21 | — | 0470-statistics-2.js |
| pickUnit | 33910 | 33 | — | 0470-statistics-2.js |
| openConverter | 33945 | 5 | — | 0470-statistics-2.js |
| convertPane | 33957 | 6 | — | 0470-statistics-2.js |
| buildConverter | 33964 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34426 | 6 | — | 0480-tools-1.js |
| toolTexts | 34437 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34450 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34459 | 4 | — | 0480-tools-1.js |
| toolMoment | 34468 | 1 | — | 0480-tools-1.js |
| toolCopy | 34469 | 1 | — | 0480-tools-1.js |
| toolKeep | 34470 | 1 | — | 0480-tools-1.js |
| toolMemo | 34472 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34473 | 1 | — | 0480-tools-1.js |
| itApi | 34474 | 8 | — | 0480-tools-1.js |
| loadCAD | 34483 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34489 | 4 | — | 0480-tools-1.js |
| cadApi | 34493 | 12 | — | 0480-tools-1.js |
| openCAD | 34505 | 4 | — | 0480-tools-1.js |
| pickCad | 34511 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34536 | 8 | — | 0480-tools-1.js |
| cadArrived | 34544 | 26 | — | 0480-tools-1.js |
| loadAR | 34571 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34574 | 4 | — | 0480-tools-1.js |
| arApi | 34580 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34587 | 3 | — | 0480-tools-1.js |
| loadTech | 34593 | 4 | — | 0480-tools-1.js |
| jsonOf | 34597 | 1 | — | 0480-tools-1.js |
| techApi | 34598 | 23 | — | 0480-tools-1.js |
| openTech | 34621 | 3 | — | 0480-tools-1.js |
| openToolLine | 34625 | 1 | — | 0480-tools-1.js |
| itKindOf | 34630 | 17 | — | 0480-tools-1.js |
| itWork | 34647 | 4 | — | 0480-tools-1.js |
| itPreview | 34652 | 8 | — | 0480-tools-1.js |
| itCommit | 34661 | 13 | — | 0480-tools-1.js |
| updateItBand | 34677 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34693 | 3 | — | 0480-tools-1.js |
| useTool | 34696 | 11 | — | 0480-tools-1.js |
| toolRow | 34707 | 5 | — | 0480-tools-1.js |
| openTools | 34712 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34780 | 2 | — | 0480-tools-1.js |
| PV | 34783 | 23 | — | 0480-tools-1.js |
| PHYS | 34808 | 146 | — | 0480-tools-1.js |
| typedSig | 34956 | 8 | — | 0480-tools-1.js |
| sigRound | 34968 | 17 | — | 0480-tools-1.js |
| unitShow | 34986 | 1 | — | 0480-tools-1.js |
| supNum | 34987 | 1 | — | 0480-tools-1.js |
| unitDim | 34990 | 8 | — | 0480-tools-1.js |
| closedExpr | 35001 | 1 | — | 0480-tools-1.js |
| physValue | 35002 | 16 | — | 0480-tools-1.js |
| physParse | 35019 | 6 | — | 0480-tools-1.js |
| physAsk | 35038 | 1 | — | 0480-tools-1.js |
| physGate | 35040 | 21 | — | 0480-tools-1.js |
| physSolve | 35061 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35113 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35310 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35311 | 1 | — | 0480-tools-1.js |
| prRng | 35314 | 5 | — | 0480-tools-1.js |
| prGcd | 35319 | 1 | — | 0480-tools-1.js |
| prQ | 35320 | 1 | — | 0480-tools-1.js |
| prQtext | 35321 | 1 | — | 0480-tools-1.js |
| prPoly | 35324 | 9 | — | 0480-tools-1.js |
| prMake | 35334 | 75 | — | 0480-tools-1.js |
| prSteps | 35410 | 1 | — | 0480-tools-1.js |
| prAsk | 35411 | 6 | — | 0480-tools-1.js |
| prAnswer | 35418 | 8 | — | 0480-tools-1.js |
| prParts | 35427 | 7 | — | 0480-tools-1.js |
| prJudge | 35435 | 23 | — | 0480-tools-1.js |
| prHint | 35459 | 11 | — | 0480-tools-1.js |
| prRedo | 35470 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35471 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35472 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35476 | 2 | — | 0480-tools-1.js |
| prIsIT | 35478 | 1 | — | 0480-tools-1.js |
| prSub | 35479 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35480 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35481 | 76 | — | 0480-tools-1.js |
| prAskIT | 35557 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35583 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35595 | 18 | — | 0480-tools-1.js |
| prHintIT | 35614 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35642 | 32 | — | 0480-tools-1.js |
| itGoName | 35790 | 6 | — | 0490-tools-2.js |
| itGo | 35796 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35801 | 23 | — | 0490-tools-2.js |
| openITIndex | 35824 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35838 | 13 | — | 0490-tools-2.js |
| prPrint | 35851 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35861 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 35971 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36055 | 1 | — | 0490-tools-2.js |
| cardOf | 36064 | 1 | — | 0490-tools-2.js |
| levelName | 36065 | 1 | — | 0490-tools-2.js |
| openLearn | 36066 | 31 | — | 0490-tools-2.js |
| cardGraph | 36098 | 37 | — | 0490-tools-2.js |
| cardExample | 36139 | 18 | — | 0490-tools-2.js |
| cardSection | 36157 | 1 | — | 0490-tools-2.js |
| symLearned | 36174 | 1 | — | 0490-tools-2.js |
| symDictInto | 36175 | 25 | — | 0490-tools-2.js |
| symExample | 36204 | 7 | — | 0490-tools-2.js |
| symSlider | 36212 | 28 | — | 0490-tools-2.js |
| openSymCard | 36241 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36268 | 33 | — | 0490-tools-2.js |
| openCard | 36302 | 34 | — | 0490-tools-2.js |
| autoArgs | 36337 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36338 | 27 | — | 0490-tools-2.js |
| keyWhere | 36369 | 8 | — | 0490-tools-2.js |
| howShown | 36377 | 1 | — | 0490-tools-2.js |
| howGo | 36378 | 1 | — | 0490-tools-2.js |
| howRow | 36379 | 9 | — | 0490-tools-2.js |
| cardForLine | 36389 | 24 | — | 0490-tools-2.js |
| cardKeys | 36414 | 1 | — | 0490-tools-2.js |
| cardHow | 36419 | 7 | — | 0490-tools-2.js |
| lsE | 36427 | 1 | — | 0490-tools-2.js |
| lsS | 36428 | 1 | — | 0490-tools-2.js |
| ownText | 36430 | 1 | — | 0490-tools-2.js |
| lessonFill | 36441 | 10 | — | 0490-tools-2.js |
| prHow | 36453 | 1 | — | 0490-tools-2.js |
| unitSheet | 36456 | 10 | — | 0490-tools-2.js |
| newestLine | 36469 | 1 | — | 0490-tools-2.js |
| openToolId | 36470 | 1 | — | 0490-tools-2.js |
| open3dTry | 36471 | 7 | — | 0490-tools-2.js |
| needLine | 36478 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36479 | 36 | — | 0490-tools-2.js |
| openAppCard | 36515 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36534 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36539 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36547 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36559 | 8 | — | 0500-lists.js |
| openLists | 36567 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36591 | 2 | — | 0510-result-actions.js |
| copyActs | 36593 | 1 | — | 0510-result-actions.js |
| valueSheet | 36594 | 6 | — | 0510-result-actions.js |
| resultSheet | 36608 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36621 | 7 | — | 0510-result-actions.js |
| keepResult | 36636 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36646 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36822 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37030 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37072 | 1 | — | 0520-settings.js |
| updateChips | 37073 | 12 | — | 0520-settings.js |
| fitBar | 37093 | 6 | — | 0520-settings.js |
| fitEntry | 37118 | 28 | — | 0520-settings.js |
| fieldInSight | 37148 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37158 | 10 | — | 0520-settings.js |
| precisionOther | 37169 | 6 | — | 0520-settings.js |
| cycle | 37175 | 7 | — | 0520-settings.js |
| quickNow | 37186 | 1 | — | 0520-settings.js |
| quickSheet | 37187 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37209 | 6 | — | 0520-settings.js |
| saveSettings | 37220 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37238 | 5 | — | 0530-about.js |
| shareApp | 37244 | 6 | — | 0530-about.js |
| sendFeedback | 37252 | 9 | — | 0530-about.js |
| openAbout | 37261 | 53 | — | 0530-about.js |
| loadLicenses | 37315 | 10 | — | 0530-about.js |
| openLicenses | 37325 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37354 | 1 | — | 0540-pro.js |
| proPrompt | 37360 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37397 | 5 | — | 0540-pro.js |
| openTerms | 37405 | 1 | — | 0540-pro.js |
| cautionLine | 37411 | 4 | — | 0540-pro.js |
| joinSentences | 37416 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37421 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37433 | 1 | — | 0540-pro.js |
| PRO_LINE | 37435 | 24 | — | 0540-pro.js |
| PRO_INFO | 37460 | 32 | — | 0540-pro.js |
| proFeatures | 37496 | 7 | — | 0540-pro.js |
| proIco | 37526 | 6 | — | 0540-pro.js |
| freeFeatures | 37533 | 6 | — | 0540-pro.js |
| openPro | 37539 | 7 | — | 0540-pro.js |
| proStrip | 37550 | 18 | — | 0540-pro.js |
| fillPro | 37568 | 78 | — | 0540-pro.js |
| buyPro | 37646 | 4 | — | 0540-pro.js |
| restorePro | 37650 | 5 | — | 0540-pro.js |
| proChanged | 37656 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37672 | 30 | — | 0550-export.js |
| plainNumber | 37707 | 4 | — | 0550-export.js |
| clearHistImport | 37719 | 4 | histImport | 0550-export.js |
| importHistory | 37723 | 6 | histImport | 0550-export.js |
| csvContext | 37744 | 6 | — | 0550-export.js |
| readContext | 37750 | 13 | — | 0550-export.js |
| mapSnapshot | 37763 | 1 | — | 0550-export.js |
| fitFormOk | 37768 | 1 | — | 0550-export.js |
| histArith | 37769 | 1 | — | 0550-export.js |
| histValueOk | 37770 | 1 | — | 0550-export.js |
| saysExact | 37773 | 1 | — | 0550-export.js |
| keptValueOk | 37774 | 1 | — | 0550-export.js |
| histDec | 37782 | 1 | — | 0550-export.js |
| histKindCell | 37790 | 1 | — | 0550-export.js |
| histValueCell | 37798 | 1 | — | 0550-export.js |
| histSolFits | 37801 | 9 | — | 0550-export.js |
| histValueFits | 37813 | 21 | — | 0550-export.js |
| histToolFromFile | 37838 | 15 | — | 0550-export.js |
| exprForm | 37857 | 1 | — | 0550-export.js |
| histKeyExpr | 37858 | 1 | — | 0550-export.js |
| histFromComma | 37860 | 7 | — | 0550-export.js |
| histFromFile | 37871 | 6 | — | 0550-export.js |
| histExprFromFile | 37880 | 4 | — | 0550-export.js |
| histMinute | 37886 | 1 | — | 0550-export.js |
| histFileSame | 37899 | 23 | — | 0550-export.js |
| histAnswerKey | 37925 | 6 | — | 0550-export.js |
| histSameLine | 37934 | 2 | — | 0550-export.js |
| renumberRead | 37940 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 37955 | 6 | — | 0550-export.js |
| parseHistoryFile | 37962 | 98 | — | 0550-export.js |
| histCsvKey | 38085 | 1 | — | 0550-export.js |
| readHistoryFile | 38094 | 85 | histPinned | 0550-export.js |
| historyFileText | 38183 | 1 | — | 0550-export.js |
| exportHistory | 38186 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38210 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38215 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38223 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38233 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38239 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38248 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38266 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38296 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38319 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38331 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38342 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38380 | 7 | — | 0570-back-pause.js |
| resetKeys | 38391 | 5 | — | 0570-back-pause.js |
| resetSheet | 38396 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38421 | 12 | — | 0570-back-pause.js |
| undoReady | 38435 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38439 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38441 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38444 | 7 | — | 0570-back-pause.js |
| resetAll | 38451 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38481 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38490 | 23 | — | 0570-back-pause.js |
| defsOf | 38513 | 1 | — | 0570-back-pause.js |
| namesGone | 38515 | 10 | — | 0570-back-pause.js |
| putBackLater | 38528 | 7 | — | 0570-back-pause.js |
| lostSheet | 38537 | 10 | — | 0570-back-pause.js |
| resetUndo | 38547 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38608 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38617 | 4 | — | 0570-back-pause.js |
| plainObj | 38621 | 1 | — | 0570-back-pause.js |
| keptInner | 38623 | 1 | — | 0570-back-pause.js |
| nameOk | 38625 | 1 | — | 0570-back-pause.js |
| textOk | 38626 | 1 | — | 0570-back-pause.js |
| defVarOk | 38627 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38628 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38631 | 2 | — | 0570-back-pause.js |
| backupValue | 38634 | 57 | — | 0570-back-pause.js |
| backupCheck | 38694 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38743 | 4 | — | 0570-back-pause.js |
| utf8Size | 38768 | 10 | — | 0570-back-pause.js |
| megabytes | 38778 | 1 | — | 0570-back-pause.js |
| groupedInt | 38779 | 1 | — | 0570-back-pause.js |
| backupOver | 38781 | 35 | — | 0570-back-pause.js |
| backupData | 38817 | 24 | — | 0570-back-pause.js |
| backupExport | 38841 | 31 | — | 0570-back-pause.js |
| backupSaved | 38873 | 12 | — | 0570-back-pause.js |
| backupImportPick | 38887 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 38905 | 13 | — | 0570-back-pause.js |
| backupArrived | 38919 | 7 | — | 0570-back-pause.js |
| backupSheet | 38927 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 38957 | 1 | — | 0570-back-pause.js |
| defineEach | 38959 | 13 | — | 0570-back-pause.js |
| backupApply | 38972 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39023 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39024 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39057 | 3 | — | 0580-boot.js |
| activeSkin | 39060 | 1 | — | 0580-boot.js |
| skinFace | 39062 | 6 | — | 0580-boot.js |
| openSettingAt | 39069 | 8 | — | 0580-boot.js |
| openThemes | 39078 | 5 | — | 0580-boot.js |
| closeSkinTip | 39088 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39089 | 21 | skinTip | 0580-boot.js |
| tellBars | 39113 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39123 | 7 | — | 0580-boot.js |
| addKeyHint | 39131 | 4 | — | 0580-boot.js |
| syncKeyHints | 39135 | 6 | — | 0580-boot.js |
| fitKeyHints | 39143 | 13 | — | 0580-boot.js |
| applyTheme | 39157 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39188 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39213 | 19 | — | 0580-boot.js |
| chooseLanguage | 39235 | 5 | — | 0580-boot.js |
| langAutoLabel | 39241 | 5 | — | 0580-boot.js |
| langAutoNote | 39246 | 1 | — | 0580-boot.js |
| setLanguage | 39247 | 25 | — | 0580-boot.js |
| laterScript | 39300 | 19 | — | 0580-boot.js |
| holdTaps | 39320 | 14 | — | 0580-boot.js |
| readKatex | 39335 | 13 | — | 0580-boot.js |
| afterStart | 39349 | 1 | — | 0580-boot.js |
| boot | 39350 | 33 | — | 0580-boot.js |
| startEngine | 39383 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39428 | 8 | — | 0580-boot.js |
