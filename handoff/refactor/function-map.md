# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,611、ページの関数の一番上の関数 1,819、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 24950 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33161 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32179 | 685 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26370 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 5911 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34084 | 258 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24694 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27825 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 29964 | 220 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15020 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 36950 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18402 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27040 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23779 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9898 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21085 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35234 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22772 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21857 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18625 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12422 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23571 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31772 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28254 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19189 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 34929 | 146 | tools | 0480-tools-1.js |
| revShells | 17881 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18145 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5207 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15724 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12592 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1932 | 7 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2927 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1753 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11640 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1939 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2432 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28435 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9006 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2894 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28548 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32051 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1936 | 60 | 2 | keepLine, releaseKept |
| histSel | 1913 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1941 | 8 | 2 | liveCell, liveCellOff |
| page | 2223 | 8 | 2 | setPage, settingsChanged |
| sugData | 13760 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1915 | 5 | 2 | memAdd, memOp |
| backupTip | 39150 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1913 | 4 | 2 | closeNews, showNews |
| fromBand | 1942 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5833 | 4 | 2 | commit, commitWork |
| stopping | 5833 | 4 | 2 | commit, commitWork |
| ansLater | 582 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39215 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1913 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1941 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2012 | 2 | 2 | autoFold, foldKeys |
| refitT | 902 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 988 | 1 | 2 | openSettings, saveSettings |
| livePending | 1940 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3700 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5833 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13081 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13760 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 37844 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38458 | 1 | 2 | fileSaved, saveText |
| S | 951 | 81 | 1 | openSettings |
| NF | 1020 | 46 | 1 | applyNumFmt |
| commaMode | 1020 | 31 | 1 | applyNumFmt |
| engineReady | 3700 | 13 | 1 | tryEngine |
| ansNos | 1771 | 10 | 1 | setAnsNos |
| PRO | 1311 | 6 | 1 | proChanged |
| dualKeys | 2432 | 6 | 1 | applyDualKeys |
| keysFolded | 2476 | 6 | 1 | foldKeys |
| rpnKeys | 2387 | 5 | 1 | buildKeypad |
| histTouching | 1955 | 4 | 1 | histTouchEnd |
| digitsSeen | 29380 | 4 | 1 | digitsMark |
| histReveal | 1945 | 3 | 1 | revealHistLine |
| pinch | 2072 | 3 | 1 | bindPinch |
| engineName | 37356 | 3 | 1 | tryEngine |
| ansFromPage | 592 | 2 | 1 | setAnsFromPage |
| liveRes | 1940 | 2 | 1 | showPreview |
| progEl | 2604 | 2 | 1 | progBand |
| rpnEl | 2804 | 2 | 1 | rpnPaint |
| previewTimer | 3700 | 2 | 1 | exprChanged |
| busyTimer | 5833 | 2 | 1 | commitWork |
| flashTimer | 6204 | 2 | 1 | flashRecorded |
| iRad | 16135 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 598 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 880 | 1 | — | 0040-settings.js |
| clampText | 881 | 1 | — | 0040-settings.js |
| textFactor | 882 | 1 | — | 0040-settings.js |
| textScale | 883 | 1 | — | 0040-settings.js |
| histScale | 884 | 1 | — | 0040-settings.js |
| wrapMode | 892 | 1 | — | 0040-settings.js |
| wrapChars | 893 | 1 | — | 0040-settings.js |
| applyWrap | 894 | 5 | — | 0040-settings.js |
| applyTextSize | 903 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 919 | 5 | refitT | 0040-settings.js |
| setTextFactor | 926 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1002 | 4 | — | 0050-number-format.js |
| localeFormat | 1009 | 11 | — | 0050-number-format.js |
| groupLike | 1027 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1042 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1084 | 14 | — | 0050-number-format.js |
| isDigit | 1098 | 1 | — | 0050-number-format.js |
| dotInComma | 1100 | 1 | — | 0050-number-format.js |
| ungroupDots | 1106 | 5 | — | 0050-number-format.js |
| unApart | 1114 | 1 | — | 0050-number-format.js |
| toInternal | 1115 | 12 | — | 0050-number-format.js |
| basedPoint | 1128 | 1 | — | 0050-number-format.js |
| toDisplay | 1133 | 1 | — | 0050-number-format.js |
| answerDisplay | 1135 | 1 | — | 0050-number-format.js |
| withSigns | 1136 | 7 | — | 0050-number-format.js |
| displayed | 1143 | 8 | — | 0050-number-format.js |
| mathSource | 1168 | 13 | — | 0050-number-format.js |
| commaMath | 1182 | 17 | — | 0050-number-format.js |
| decSign | 1200 | 1 | — | 0050-number-format.js |
| digitSpaces | 1212 | 27 | — | 0050-number-format.js |
| groupedRun | 1242 | 11 | — | 0050-number-format.js |
| barsProblem | 1256 | 5 | — | 0050-number-format.js |
| formatProblem | 1262 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1312 | 8 | — | 0060-pro.js |
| proOffered | 1320 | 1 | — | 0060-pro.js |
| hasPro | 1321 | 1 | — | 0060-pro.js |
| proGate | 1392 | 6 | — | 0060-pro.js |
| maxPrecision | 1398 | 1 | — | 0060-pro.js |
| try3dLeft | 1408 | 4 | — | 0060-pro.js |
| can3d | 1412 | 1 | — | 0060-pro.js |
| may3d | 1414 | 1 | — | 0060-pro.js |
| open3dOk | 1416 | 6 | — | 0060-pro.js |
| startTry3d | 1422 | 6 | — | 0060-pro.js |
| endTry3d | 1429 | 7 | — | 0060-pro.js |
| showTry3d | 1436 | 1 | — | 0060-pro.js |
| trycadLeft | 1441 | 1 | — | 0060-pro.js |
| trycadMark | 1445 | 1 | — | 0060-pro.js |
| trycadWasOn | 1446 | 1 | — | 0060-pro.js |
| cadOk | 1447 | 12 | — | 0060-pro.js |
| endTrycad | 1459 | 6 | — | 0060-pro.js |
| left3d | 1467 | 6 | — | 0060-pro.js |
| reviewApi | 1497 | 4 | — | 0060-pro.js |
| reviewRec | 1501 | 1 | — | 0060-pro.js |
| installTime | 1509 | 6 | — | 0060-pro.js |
| reviewWhy | 1516 | 22 | — | 0060-pro.js |
| reviewMoment | 1539 | 6 | — | 0060-pro.js |
| askReview | 1545 | 6 | — | 0060-pro.js |
| reviewNote | 1551 | 1 | — | 0060-pro.js |
| noteUse | 1557 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1562 | 9 | — | 0060-pro.js |
| reviewDone | 1572 | 7 | — | 0060-pro.js |
| decimalsOnly | 1586 | 1 | — | 0060-pro.js |
| withFraction | 1588 | 1 | — | 0060-pro.js |
| optsFor | 1589 | 4 | — | 0060-pro.js |
| addNotes | 1596 | 4 | — | 0060-pro.js |
| exactBeside | 1603 | 4 | — | 0060-pro.js |
| plainerForms | 1607 | 19 | — | 0060-pro.js |
| engineOpts | 1626 | 7 | — | 0060-pro.js |
| timeLimit | 1658 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1676 | 14 | — | 0070-history.js |
| histLineCheck | 1718 | 16 | — | 0070-history.js |
| validAnsNo | 1734 | 1 | — | 0070-history.js |
| histNoOf | 1752 | 1 | — | 0070-history.js |
| numberLines | 1755 | 6 | histNo | 0070-history.js |
| ansSkip | 1770 | 1 | — | 0070-history.js |
| setAnsNos | 1779 | 4 | ansNos | 0070-history.js |
| ansOf | 1785 | 13 | — | 0070-history.js |
| ansFollowHistory | 1800 | 9 | — | 0070-history.js |
| ansOfNow | 1810 | 7 | — | 0070-history.js |
| keepAsAns | 1819 | 15 | — | 0070-history.js |
| ansAgain | 1834 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1857 | 6 | — | 0070-history.js |
| ansNowAt | 1864 | 6 | — | 0070-history.js |
| toAsk | 1885 | 1 | — | 0070-history.js |
| askUses | 1886 | 16 | — | 0070-history.js |
| saveHistoryNow | 1903 | 1 | — | 0070-history.js |
| trimHistory | 1906 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1966 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1972 | 1 | — | 0080-elements-1.js |
| histUser | 1973 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1974 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2000 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2015 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2026 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2048 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2054 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2073 | 1 | — | 0080-elements-1.js |
| pinchApply | 2076 | 9 | — | 0080-elements-1.js |
| freezeLong | 2089 | 9 | — | 0080-elements-1.js |
| thawLong | 2098 | 1 | — | 0080-elements-1.js |
| bindPinch | 2099 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2209 | 1 | — | 0080-elements-1.js |
| makeKey | 2248 | 46 | — | 0080-elements-1.js |
| bindPress | 2297 | 25 | — | 0080-elements-1.js |
| openVarPop | 2325 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2337 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2343 | 1 | — | 0080-elements-1.js |
| symPage | 2347 | 23 | — | 0080-elements-1.js |
| symFields | 2371 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2388 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2434 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2457 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2458 | 12 | — | 0080-elements-1.js |
| foldKeys | 2477 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2493 | 35 | — | 0080-elements-1.js |
| setPage | 2528 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2541 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2554 | 9 | — | 0080-elements-1.js |
| progOn | 2574 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2575 | 4 | — | 0080-elements-1.js |
| progType | 2580 | 7 | — | 0080-elements-1.js |
| progInt | 2588 | 5 | — | 0080-elements-1.js |
| progParts | 2593 | 11 | — | 0080-elements-1.js |
| progBand | 2605 | 10 | progEl | 0080-elements-1.js |
| progSave | 2615 | 1 | — | 0080-elements-1.js |
| rpnClean | 2631 | 10 | — | 0080-elements-1.js |
| rpnItem | 2642 | 8 | — | 0080-elements-1.js |
| rpnLine | 2651 | 1 | — | 0080-elements-1.js |
| rpnFill | 2653 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2660 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2667 | 1 | — | 0080-elements-1.js |
| rpnSave | 2669 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2670 | 1 | — | 0080-elements-1.js |
| rpnKey | 2674 | 7 | — | 0080-elements-1.js |
| rpnArg | 2684 | 14 | — | 0080-elements-1.js |
| rpnWork | 2701 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2711 | 1 | — | 0080-elements-1.js |
| rpnTake | 2712 | 16 | — | 0080-elements-1.js |
| rpnOp | 2728 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2753 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2764 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2775 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2781 | 7 | — | 0080-elements-1.js |
| rpnShown | 2792 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2805 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2834 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2837 | 6 | — | 0080-elements-1.js |
| progRefresh | 2844 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2849 | 37 | — | 0080-elements-1.js |
| offerUndo | 2895 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2900 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2918 | 6 | — | 0080-elements-1.js |
| nfOpts | 2928 | 1 | — | 0080-elements-1.js |
| tgt | 2932 | 1 | — | 0080-elements-1.js |
| boxed | 2932 | 1 | — | 0080-elements-1.js |
| targetChanged | 2935 | 1 | — | 0080-elements-1.js |
| boxSelected | 2937 | 1 | — | 0080-elements-1.js |
| stepOver | 2939 | 1 | — | 0080-elements-1.js |
| insert | 2940 | 34 | — | 0080-elements-1.js |
| naturalKey | 2979 | 17 | — | 0080-elements-1.js |
| naturalMove | 2998 | 11 | — | 0080-elements-1.js |
| mlOn | 3017 | 1 | — | 0080-elements-1.js |
| mlSetup | 3028 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3059 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3061 | 1 | — | 0080-elements-1.js |
| mlFromField | 3065 | 22 | — | 0080-elements-1.js |
| mlPlain | 3087 | 5 | — | 0080-elements-1.js |
| mlChanged | 3094 | 9 | — | 0080-elements-1.js |
| mlText | 3103 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3104 | 2 | — | 0080-elements-1.js |
| mlWords | 3107 | 5 | — | 0080-elements-1.js |
| mlInsert | 3113 | 14 | — | 0080-elements-1.js |
| mlAction | 3128 | 8 | — | 0080-elements-1.js |
| action | 3136 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3226 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3345 | 14 | — | 0080-elements-1.js |
| autosize | 3359 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3381 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3388 | 15 | — | 0080-elements-1.js |
| revealX | 3403 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3426 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3461 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3462 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3498 | 1 | — | 0086-key-modes.js |
| kmParen | 3500 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3506 | 5 | — | 0086-key-modes.js |
| kmBuild | 3511 | 12 | — | 0086-key-modes.js |
| firstModes | 3524 | 5 | — | 0086-key-modes.js |
| kmTitle | 3537 | 1 | — | 0086-key-modes.js |
| kmChoose | 3538 | 5 | — | 0086-key-modes.js |
| kmSet | 3543 | 4 | — | 0086-key-modes.js |
| kmSync | 3548 | 23 | — | 0086-key-modes.js |
| kmLeave | 3572 | 1 | — | 0086-key-modes.js |
| focusExpr | 3573 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3587 | 9 | — | 0090-elements-2.js |
| normalizeExpr | 3606 | 9 | — | 0090-elements-2.js |
| givenExpr | 3622 | 46 | — | 0090-elements-2.js |
| stopped | 3669 | 1 | — | 0090-elements-2.js |
| partOnly | 3671 | 14 | — | 0090-elements-2.js |
| leftOver | 3686 | 4 | — | 0090-elements-2.js |
| normalizeField | 3690 | 7 | — | 0090-elements-2.js |
| noteField | 3707 | 9 | — | 0090-elements-2.js |
| stepField | 3716 | 13 | — | 0090-elements-2.js |
| syncTyping | 3752 | 1 | — | 0090-elements-2.js |
| exprChanged | 3753 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3774 | 1 | — | 0090-elements-2.js |
| asRead | 3775 | 1 | — | 0090-elements-2.js |
| treeProblem | 3783 | 28 | — | 0090-elements-2.js |
| isOpen | 3812 | 1 | — | 0090-elements-2.js |
| updateMathView | 3816 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3849 | 9 | — | 0090-elements-2.js |
| mathMarks | 3861 | 9 | — | 0090-elements-2.js |
| naturalSource | 3876 | 8 | — | 0090-elements-2.js |
| revealAt | 3884 | 10 | — | 0090-elements-2.js |
| revealIn | 3895 | 5 | — | 0090-elements-2.js |
| inputNotes | 3946 | 72 | — | 0090-elements-2.js |
| withNotes | 4020 | 10 | — | 0090-elements-2.js |
| previewFor | 4032 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4057 | 9 | — | 0090-elements-2.js |
| previewRefs | 4069 | 9 | — | 0090-elements-2.js |
| stopPreview | 4080 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4081 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4120 | 17 | — | 0090-elements-2.js |
| resultOf | 4139 | 1 | — | 0090-elements-2.js |
| shownText | 4140 | 6 | — | 0090-elements-2.js |
| displayResult | 4146 | 7 | — | 0090-elements-2.js |
| typedAgain | 4157 | 5 | — | 0090-elements-2.js |
| copyResultText | 4162 | 5 | — | 0090-elements-2.js |
| latexOf | 4170 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4204 | 20 | — | 0090-elements-2.js |
| ungroupText | 4226 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4232 | 4 | — | 0090-elements-2.js |
| resultText | 4236 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4247 | 40 | — | 0090-elements-2.js |
| supText | 4300 | 1 | — | 0090-elements-2.js |
| topApprox | 4302 | 13 | — | 0090-elements-2.js |
| answerWords | 4318 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4326 | 1 | — | 0090-elements-2.js |
| solved | 4327 | 1 | — | 0090-elements-2.js |
| resultLines | 4336 | 7 | — | 0090-elements-2.js |
| hasUnits | 4344 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4352 | 7 | — | 0090-elements-2.js |
| numberNodes | 4362 | 41 | — | 0090-elements-2.js |
| plainInto | 4404 | 14 | — | 0090-elements-2.js |
| groupText | 4424 | 14 | — | 0090-elements-2.js |
| mathWords | 4442 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4506 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4537 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4574 | 13 | — | 0090-elements-2.js |
| showResult | 4587 | 20 | — | 0090-elements-2.js |
| showReply | 4607 | 1 | — | 0090-elements-2.js |
| fitLines | 4610 | 34 | — | 0090-elements-2.js |
| isMathWord | 4647 | 1 | — | 0090-elements-2.js |
| mathResult | 4650 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4864 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4865 | 6 | — | 0090-elements-2.js |
| argName | 4951 | 8 | — | 0090-elements-2.js |
| argNames | 4959 | 1 | — | 0090-elements-2.js |
| kindText | 4960 | 7 | — | 0090-elements-2.js |
| localMessage | 4969 | 16 | — | 0090-elements-2.js |
| sayable | 4993 | 1 | — | 0090-elements-2.js |
| POLE | 4994 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4995 | 1 | — | 0090-elements-2.js |
| typedCall | 4997 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5001 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5012 | 1 | — | 0100-giac-1.js |
| casKind | 5016 | 4 | — | 0100-giac-1.js |
| lateReply | 5020 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5022 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5035 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5036 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5046 | 7 | — | 0100-giac-1.js |
| casHint | 5054 | 13 | — | 0100-giac-1.js |
| casLoad | 5070 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5074 | 9 | — | 0100-giac-1.js |
| casFailText | 5085 | 1 | — | 0100-giac-1.js |
| casPlain | 5092 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5093 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5098 | 6 | — | 0100-giac-1.js |
| casChecks | 5107 | 1 | — | 0100-giac-1.js |
| casSame | 5108 | 1 | — | 0100-giac-1.js |
| casClose | 5108 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5109 | 1 | — | 0100-giac-1.js |
| casCheck | 5109 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5116 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5146 | 21 | — | 0100-giac-1.js |
| casAngled | 5172 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5178 | 16 | — | 0100-giac-1.js |
| casSigned | 5197 | 9 | — | 0100-giac-1.js |
| casTry | 5207 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5355 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5378 | 65 | — | 0100-giac-1.js |
| whyNone | 5444 | 6 | — | 0100-giac-1.js |
| topArgs | 5451 | 10 | — | 0100-giac-1.js |
| orderNote | 5463 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5466 | 1 | — | 0100-giac-1.js |
| engineForm | 5467 | 1 | — | 0100-giac-1.js |
| exactAgain | 5478 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5489 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5527 | 15 | — | 0100-giac-1.js |
| quantityName | 5542 | 1 | — | 0100-giac-1.js |
| dimText | 5544 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5556 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5566 | 11 | — | 0100-giac-1.js |
| targetOf | 5578 | 19 | — | 0100-giac-1.js |
| dimSum | 5598 | 1 | — | 0100-giac-1.js |
| powersOf | 5599 | 1 | — | 0100-giac-1.js |
| sourceOf | 5601 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5620 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5621 | 1 | — | 0100-giac-1.js |
| otherKind | 5622 | 1 | — | 0100-giac-1.js |
| nearKind | 5625 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5683 | 25 | — | 0100-giac-1.js |
| showPreview | 5716 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5728 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5729 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5730 | 39 | — | 0100-giac-1.js |
| inchHint | 5772 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5786 | 1 | — | 0100-giac-1.js |
| symbolNote | 5789 | 21 | — | 0100-giac-1.js |
| inNote | 5811 | 4 | — | 0100-giac-1.js |
| inchNote | 5815 | 10 | — | 0100-giac-1.js |
| cutMessage | 5826 | 6 | — | 0100-giac-1.js |
| STARTING | 5833 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5848 | 1 | — | 0100-giac-1.js |
| fieldStep | 5849 | 1 | — | 0100-giac-1.js |
| later | 5850 | 1 | — | 0100-giac-1.js |
| waits | 5851 | 1 | — | 0100-giac-1.js |
| commit | 5872 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5891 | 5 | — | 0100-giac-1.js |
| unanswered | 5898 | 7 | — | 0100-giac-1.js |
| exactCame | 5908 | 3 | — | 0100-giac-1.js |
| commitWork | 5911 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6196 | 1 | — | 0100-giac-1.js |
| keptStale | 6197 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6201 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6205 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6216 | 11 | — | 0100-giac-1.js |
| keepLine | 6227 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6268 | 20 | — | 0100-giac-1.js |
| releaseKept | 6290 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6322 | 1 | — | 0100-giac-1.js |
| keptCut | 6329 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6380 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6405 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6438 | 16 | — | 0100-giac-1.js |
| definitionKept | 6456 | 23 | — | 0100-giac-1.js |
| definitionMade | 6479 | 11 | — | 0100-giac-1.js |
| setInput | 6490 | 12 | — | 0100-giac-1.js |
| hasAns | 6508 | 1 | — | 0110-giac-2.js |
| ansResolved | 6509 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6530 | 7 | — | 0110-giac-2.js |
| announce | 6562 | 7 | — | 0110-giac-2.js |
| formBoxes | 6595 | 1 | — | 0110-giac-2.js |
| cfRow | 6597 | 1 | — | 0110-giac-2.js |
| cfCol | 6598 | 1 | — | 0110-giac-2.js |
| cfOp | 6599 | 1 | — | 0110-giac-2.js |
| cfBig | 6600 | 1 | — | 0110-giac-2.js |
| cfT | 6601 | 1 | — | 0110-giac-2.js |
| cfLbl | 6602 | 1 | — | 0110-giac-2.js |
| textWidth | 6702 | 1 | — | 0110-giac-2.js |
| cfTeX | 6704 | 1 | — | 0110-giac-2.js |
| renderTeX | 6705 | 4 | — | 0110-giac-2.js |
| scanBox | 6713 | 11 | — | 0110-giac-2.js |
| boxText | 6725 | 5 | — | 0110-giac-2.js |
| asUnknown | 6733 | 5 | — | 0110-giac-2.js |
| formUnknown | 6741 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6743 | 9 | — | 0110-giac-2.js |
| formVar | 6753 | 5 | — | 0110-giac-2.js |
| formValue | 6758 | 10 | — | 0110-giac-2.js |
| eqNames | 6769 | 4 | — | 0110-giac-2.js |
| countEq | 6773 | 1 | — | 0110-giac-2.js |
| formProblems | 6775 | 36 | — | 0110-giac-2.js |
| formMissing | 6812 | 9 | — | 0110-giac-2.js |
| openForm | 6822 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6945 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7007 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7031 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7081 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7085 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7120 | 7 | — | 0110-giac-2.js |
| showCellPos | 7127 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7132 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7161 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7171 | 1 | — | 0110-giac-2.js |
| buildEquations | 7172 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7206 | 2 | — | 0110-giac-2.js |
| removeEquation | 7208 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7219 | 6 | — | 0110-giac-2.js |
| eqSide | 7226 | 5 | — | 0110-giac-2.js |
| solveExpr | 7231 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7245 | 4 | — | 0110-giac-2.js |
| closeForm | 7249 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7261 | 4 | — | 0110-giac-2.js |
| focusBox | 7268 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7277 | 11 | — | 0110-giac-2.js |
| formEnter | 7291 | 17 | — | 0110-giac-2.js |
| formChanged | 7308 | 68 | — | 0110-giac-2.js |
| revealResult | 7380 | 14 | — | 0110-giac-2.js |
| formInsert | 7395 | 17 | — | 0110-giac-2.js |
| formCalculate | 7412 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7445 | 8 | — | 0110-giac-2.js |
| formRestore | 7453 | 8 | — | 0110-giac-2.js |
| formRemember | 7462 | 19 | — | 0110-giac-2.js |
| keepDraft | 7484 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7489 | 5 | — | 0110-giac-2.js |
| formStep | 7495 | 14 | — | 0110-giac-2.js |
| formClear | 7509 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7520 | 23 | — | 0110-giac-2.js |
| matrixCells | 7544 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7554 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7567 | 8 | — | 0110-giac-2.js |
| tableIn | 7584 | 18 | — | 0110-giac-2.js |
| splitRow | 7602 | 1 | — | 0110-giac-2.js |
| pasteValue | 7618 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7626 | 10 | — | 0110-giac-2.js |
| pastedValues | 7637 | 7 | — | 0110-giac-2.js |
| pastedCells | 7645 | 8 | — | 0110-giac-2.js |
| pasteText | 7655 | 6 | — | 0110-giac-2.js |
| clipApi | 7664 | 1 | — | 0110-giac-2.js |
| clipShow | 7667 | 4 | — | 0110-giac-2.js |
| clipLook | 7671 | 8 | — | 0110-giac-2.js |
| clipPaste | 7679 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7692 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7761 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7770 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7799 | 27 | — | 0110-giac-2.js |
| parseBlock | 7827 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7841 | 21 | — | 0110-giac-2.js |
| formPaste | 7862 | 28 | — | 0110-giac-2.js |
| splitTop | 7892 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7903 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7946 | 9 | — | 0110-giac-2.js |
| hasX | 7961 | 1 | — | 0110-giac-2.js |
| r6 | 7962 | 1 | — | 0110-giac-2.js |
| eqVars | 7963 | 4 | — | 0110-giac-2.js |
| formGraphable | 7967 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7987 | 12 | — | 0110-giac-2.js |
| around | 7999 | 1 | — | 0110-giac-2.js |
| pairText | 8001 | 1 | — | 0110-giac-2.js |
| formGraph | 8002 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8086 | 11 | — | 0120-giac-3.js |
| plotSystem | 8098 | 15 | — | 0120-giac-3.js |
| matrixRows | 8124 | 15 | — | 0120-giac-3.js |
| graphRoute | 8139 | 39 | — | 0120-giac-3.js |
| graphOf | 8178 | 23 | — | 0120-giac-3.js |
| graphLabel | 8202 | 2 | — | 0120-giac-3.js |
| plottable | 8209 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8218 | 1 | — | 0120-giac-3.js |
| beforeClose | 8220 | 4 | — | 0120-giac-3.js |
| selectBox | 8226 | 17 | — | 0120-giac-3.js |
| firstPart | 8245 | 1 | — | 0120-giac-3.js |
| referenceParts | 8259 | 1 | — | 0120-giac-3.js |
| referenceText | 8260 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8261 | 1 | — | 0120-giac-3.js |
| lineRefs | 8263 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8264 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8291 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8313 | 1 | — | 0120-giac-3.js |
| asValue | 8316 | 1 | — | 0120-giac-3.js |
| refsPut | 8318 | 23 | — | 0120-giac-3.js |
| putAns | 8347 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8358 | 1 | — | 0120-giac-3.js |
| isOwnName | 8369 | 1 | — | 0120-giac-3.js |
| ansApart | 8370 | 1 | — | 0120-giac-3.js |
| ansFixed | 8371 | 12 | — | 0120-giac-3.js |
| ansNot | 8383 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8397 | 1 | — | 0120-giac-3.js |
| hasConstant | 8430 | 4 | — | 0120-giac-3.js |
| rowValue | 8435 | 9 | — | 0120-giac-3.js |
| wrapValue | 8449 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8452 | 7 | — | 0120-giac-3.js |
| roundHowText | 8460 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8466 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8472 | 1 | — | 0120-giac-3.js |
| sureZeros | 8477 | 6 | — | 0120-giac-3.js |
| endsOf | 8484 | 4 | — | 0120-giac-3.js |
| farFrom | 8489 | 8 | — | 0120-giac-3.js |
| halfUlp | 8498 | 1 | — | 0120-giac-3.js |
| keptValue | 8506 | 11 | — | 0120-giac-3.js |
| applyUnc | 8519 | 1 | — | 0120-giac-3.js |
| settlePM | 8524 | 1 | — | 0120-giac-3.js |
| settleUnc | 8529 | 24 | — | 0120-giac-3.js |
| pmRight | 8570 | 1 | — | 0120-giac-3.js |
| lossKind | 8571 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8586 | 1 | — | 0120-giac-3.js |
| lossFound | 8590 | 18 | — | 0120-giac-3.js |
| settleLoss | 8610 | 35 | — | 0120-giac-3.js |
| lossPreview | 8647 | 6 | — | 0120-giac-3.js |
| decParts | 8655 | 1 | — | 0120-giac-3.js |
| sigDigits | 8657 | 1 | — | 0120-giac-3.js |
| roundSig | 8659 | 1 | — | 0120-giac-3.js |
| decAgree | 8661 | 1 | — | 0120-giac-3.js |
| curPrecision | 8663 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8667 | 1 | — | 0120-giac-3.js |
| ansBack | 8683 | 10 | ansLater | 0120-giac-3.js |
| isSure | 8701 | 1 | — | 0120-giac-3.js |
| bigGet | 8707 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8710 | 1 | — | 0120-giac-3.js |
| bigTried | 8711 | 1 | — | 0120-giac-3.js |
| hpGet | 8712 | 1 | — | 0120-giac-3.js |
| selUnc | 8716 | 5 | — | 0120-giac-3.js |
| lineUsable | 8722 | 1 | — | 0120-giac-3.js |
| refApprox | 8724 | 7 | — | 0120-giac-3.js |
| refineRefs | 8735 | 36 | — | 0120-giac-3.js |
| askExact | 8781 | 8 | — | 0120-giac-3.js |
| askValue | 8789 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8805 | 23 | — | 0120-giac-3.js |
| knowSure | 8830 | 26 | — | 0120-giac-3.js |
| sureRefs | 8857 | 6 | — | 0120-giac-3.js |
| lineAgain | 8868 | 1 | — | 0120-giac-3.js |
| ungrouped | 8869 | 1 | — | 0120-giac-3.js |
| bigExact | 8870 | 28 | — | 0120-giac-3.js |
| endsWithValue | 8911 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8923 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8929 | 4 | — | 0120-giac-3.js |
| insertResult | 8934 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 8973 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8982 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8984 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8990 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8991 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8999 | 1 | — | 0120-giac-3.js |
| renderHistory | 9007 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9046 | 6 | — | 0120-giac-3.js |
| drawOlder | 9052 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9070 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9074 | 12 | — | 0120-giac-3.js |
| historyItem | 9087 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9150 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9176 | 16 | — | 0120-giac-3.js |
| oneItems | 9199 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9200 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9201 | 11 | — | 0120-giac-3.js |
| oneLines | 9212 | 14 | — | 0120-giac-3.js |
| edgeFade | 9228 | 6 | — | 0120-giac-3.js |
| fadeSel | 9238 | 1 | — | 0120-giac-3.js |
| fadesIn | 9239 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9252 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9265 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9296 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9348 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9349 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9357 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9392 | 1 | — | 0120-giac-3.js |
| historyMenu | 9393 | 93 | — | 0120-giac-3.js |
| functionOfX | 9488 | 8 | — | 0120-giac-3.js |
| outerParens | 9497 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9512 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9571 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9581 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9593 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9608 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9613 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9626 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9628 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9641 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9644 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9665 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9671 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9672 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9679 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9709 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9710 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9714 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9732 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9850 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9898 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10089 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10151 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10186 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10207 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11321 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11335 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11338 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11344 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11345 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11362 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11366 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11367 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11379 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11389 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11451 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11491 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11624 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11666 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11673 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11674 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11686 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11687 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11688 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11689 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11695 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11721 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11735 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11742 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11758 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11827 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11869 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11878 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11887 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11896 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 11906 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 11922 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 11930 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 11936 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 11952 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 11957 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11969 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11970 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11972 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11975 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11981 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 11994 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11995 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11997 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12004 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12025 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12036 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12047 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12068 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12078 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12088 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12095 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12103 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12104 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12153 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12157 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12167 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12216 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12234 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12235 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12236 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12237 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12240 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12245 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12252 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12255 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12268 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12270 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12281 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12289 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12317 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12319 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12333 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12349 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12383 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12397 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12404 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12405 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12417 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12422 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12584 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12594 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12612 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12621 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12642 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12648 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12669 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12675 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12685 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12700 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12732 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12737 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12776 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12806 | 4 | — | 0150-a-line-of-the.js |
| layers | 12810 | 17 | — | 0150-a-line-of-the.js |
| panel | 12829 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12874 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 12949 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 12957 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 12974 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13025 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13055 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13082 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13087 | 14 | — | 0160-examples.js |
| runStarter | 13101 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13111 | 1 | — | 0160-examples.js |
| useExample | 13253 | 4 | — | 0160-examples.js |
| openExamples | 13257 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13293 | 8 | — | 0170-catalogs.js |
| readCatalog | 13308 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13374 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13382 | 7 | — | 0170-catalogs.js |
| catName | 13430 | 1 | — | 0170-catalogs.js |
| openCatalog | 13600 | 67 | — | 0170-catalogs.js |
| localName | 13672 | 8 | — | 0170-catalogs.js |
| catalogRow | 13680 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13720 | 6 | — | 0170-catalogs.js |
| argSep | 13728 | 1 | — | 0170-catalogs.js |
| syntaxText | 13729 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13740 | 4 | — | 0170-catalogs.js |
| useItem | 13744 | 5 | — | 0170-catalogs.js |
| unitText | 13787 | 5 | — | 0170-catalogs.js |
| loadSugData | 13792 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13799 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13827 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13843 | 15 | — | 0170-catalogs.js |
| unitsIn | 13860 | 14 | — | 0170-catalogs.js |
| unitNote | 13874 | 1 | — | 0170-catalogs.js |
| conversionChips | 13914 | 13 | — | 0170-catalogs.js |
| nameChips | 13929 | 40 | — | 0170-catalogs.js |
| unitCategory | 13970 | 4 | — | 0170-catalogs.js |
| showSuggest | 13974 | 11 | — | 0170-catalogs.js |
| applySuggest | 13986 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14013 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14055 | 62 | — | 0170-catalogs.js |
| argContext | 14123 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14141 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14178 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14210 | 1 | — | 0180-plot.js |
| topParts | 14212 | 12 | — | 0180-plot.js |
| topEquals | 14225 | 9 | — | 0180-plot.js |
| polarText | 14235 | 1 | — | 0180-plot.js |
| lineItems | 14237 | 28 | — | 0180-plot.js |
| equal2dKey | 14269 | 1 | — | 0180-plot.js |
| equal2dFor | 14270 | 9 | — | 0180-plot.js |
| plotItems | 14279 | 7 | — | 0180-plot.js |
| itemDefines | 14289 | 1 | — | 0180-plot.js |
| boxKind | 14304 | 1 | — | 0180-plot.js |
| tRange | 14306 | 1 | — | 0180-plot.js |
| sampleCurve | 14308 | 28 | — | 0180-plot.js |
| marchCells | 14338 | 48 | — | 0180-plot.js |
| gridAxis | 14386 | 1 | — | 0180-plot.js |
| computeImplicit | 14388 | 50 | — | 0180-plot.js |
| implicitWindow | 14439 | 8 | — | 0180-plot.js |
| shownExpr | 14450 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14462 | 1 | — | 0190-sliders.js |
| fkLetters | 14465 | 4 | — | 0190-sliders.js |
| sliderLetters | 14469 | 10 | — | 0190-sliders.js |
| withSliders | 14480 | 4 | — | 0190-sliders.js |
| sliderOf | 14487 | 9 | — | 0190-sliders.js |
| sliderSet | 14496 | 5 | — | 0190-sliders.js |
| sliderValues | 14501 | 5 | — | 0190-sliders.js |
| sliderShown | 14506 | 1 | — | 0190-sliders.js |
| sliderBox | 14509 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14637 | 22 | — | 0190-sliders.js |
| sliderGif | 14661 | 39 | — | 0190-sliders.js |
| frameWithBand | 14701 | 12 | — | 0190-sliders.js |
| closedCurve | 14715 | 6 | — | 0190-sliders.js |
| selfCrossings | 14727 | 35 | — | 0190-sliders.js |
| crossesItself | 14762 | 40 | — | 0190-sliders.js |
| polarCover | 14811 | 42 | — | 0190-sliders.js |
| overlapShare | 14853 | 38 | — | 0190-sliders.js |
| polarAreaParts | 14893 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 14924 | 1 | — | 0190-sliders.js |
| curveValue | 14925 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 14946 | 23 | — | 0190-sliders.js |
| computeCurves | 14969 | 12 | — | 0190-sliders.js |
| curvesBox | 14982 | 8 | — | 0190-sliders.js |
| drawCurves | 14990 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15010 | 10 | — | 0190-sliders.js |
| openPlot | 15020 | 213 | — | 0190-sliders.js |
| openPlotWith | 15241 | 30 | — | 0190-sliders.js |
| askEngine | 15276 | 4 | — | 0190-sliders.js |
| askNumber | 15285 | 4 | — | 0190-sliders.js |
| askText | 15291 | 1 | — | 0190-sliders.js |
| withoutC | 15295 | 8 | — | 0190-sliders.js |
| applyPending | 15304 | 45 | — | 0190-sliders.js |
| compute | 15349 | 98 | — | 0190-sliders.js |
| autoView | 15447 | 50 | — | 0190-sliders.js |
| ctlRoom | 15498 | 4 | — | 0190-sliders.js |
| withoutRoom | 15503 | 5 | — | 0190-sliders.js |
| gifRoom | 15509 | 5 | — | 0190-sliders.js |
| niceStep | 15514 | 6 | — | 0190-sliders.js |
| fmt | 15521 | 7 | — | 0190-sliders.js |
| gridValues | 15530 | 8 | — | 0190-sliders.js |
| viewOk | 15539 | 4 | — | 0190-sliders.js |
| draw | 15543 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15654 | 27 | — | 0190-sliders.js |
| shortValue | 15683 | 10 | — | 0190-sliders.js |
| zoom | 15693 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15724 | 134 | — | 0190-sliders.js |
| showPoint | 15858 | 22 | — | 0190-sliders.js |
| setItems | 15881 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 15913 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 15961 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 15962 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 15967 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 15983 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 15987 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 15988 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16003 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16032 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16046 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16071 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16133 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16138 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16139 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16141 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16145 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16157 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16171 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16177 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16186 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16212 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16230 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16254 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16266 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16275 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16278 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16280 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16288 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16308 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16331 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16339 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16341 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16355 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16381 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16383 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16389 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16411 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16413 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16433 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16456 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16462 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16469 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16491 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16522 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16528 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16538 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16570 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16590 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16592 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16602 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16620 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16628 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16635 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16652 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16664 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16677 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16679 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16684 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16690 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16691 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16693 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16694 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16701 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16711 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16719 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16771 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16792 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16797 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16805 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16820 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16852 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 16921 | 65 | — | 0230-area.js |
| syncAreaBox | 16987 | 8 | — | 0230-area.js |
| setAreaOpen | 16997 | 11 | — | 0230-area.js |
| revToggled | 17010 | 11 | — | 0230-area.js |
| revFailed | 17029 | 6 | — | 0230-area.js |
| revLit | 17035 | 1 | — | 0230-area.js |
| revTo3d | 17036 | 25 | — | 0230-area.js |
| revHint | 17063 | 13 | — | 0230-area.js |
| revReady | 17078 | 7 | — | 0230-area.js |
| buildShapes | 17089 | 27 | — | 0230-area.js |
| buildShapes2d | 17116 | 1 | — | 0230-area.js |
| drawShape2d | 17119 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17131 | 23 | — | 0230-area.js |
| areaG | 17154 | 1 | — | 0230-area.js |
| areaTyped | 17158 | 1 | — | 0230-area.js |
| areaPairChanged | 17159 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17231 | 16 | — | 0230-area.js |
| findCrossings | 17251 | 44 | — | 0230-area.js |
| crossingsOver | 17298 | 12 | — | 0230-area.js |
| short | 17311 | 1 | — | 0230-area.js |
| splitRoots | 17313 | 8 | — | 0230-area.js |
| computeArea | 17324 | 12 | — | 0230-area.js |
| areaNotDrawn | 17337 | 10 | — | 0230-area.js |
| areaKey | 17348 | 4 | — | 0230-area.js |
| showAreaMode | 17352 | 7 | — | 0230-area.js |
| setAreaMode | 17359 | 11 | — | 0230-area.js |
| revealArea | 17371 | 9 | — | 0230-area.js |
| computeAreaOnly | 17381 | 95 | — | 0230-area.js |
| seriesY | 17478 | 11 | — | 0230-area.js |
| drawArea | 17489 | 88 | — | 0230-area.js |
| fmtK | 17578 | 5 | — | 0230-area.js |
| revState | 17584 | 4 | — | 0230-area.js |
| revUndoable | 17588 | 12 | — | 0230-area.js |
| revRestore | 17600 | 7 | — | 0230-area.js |
| revOpen | 17608 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17627 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17628 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17630 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17635 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17647 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17650 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17663 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17678 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17727 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17734 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17741 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17752 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17775 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17796 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17810 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17820 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17824 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 17879 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 17881 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18027 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18054 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18145 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18291 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18323 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18336 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18352 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18353 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18355 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18367 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18380 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18387 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18391 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18402 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18608 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18625 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18791 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18809 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18812 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18836 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18856 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18863 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 18888 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 18901 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 18967 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19080 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19115 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19128 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19158 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19180 | 1 | — | 0260-volume.js |
| shapeTo3d | 19182 | 7 | — | 0260-volume.js |
| buildVolume3d | 19189 | 146 | — | 0260-volume.js |
| volumeAuto | 19337 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19349 | 7 | — | 0260-volume.js |
| drawSphere | 19358 | 26 | — | 0260-volume.js |
| clearVolume | 19385 | 8 | — | 0260-volume.js |
| setVolumeShade | 19395 | 15 | — | 0260-volume.js |
| solidNow | 19418 | 7 | — | 0260-volume.js |
| showSolidValues | 19425 | 17 | — | 0260-volume.js |
| solidRefresh | 19443 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19448 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19455 | 30 | — | 0260-volume.js |
| volumeSetup | 19486 | 10 | — | 0260-volume.js |
| realRegion | 19506 | 10 | — | 0260-volume.js |
| findRealRegion | 19516 | 58 | — | 0260-volume.js |
| signChanges | 19575 | 9 | — | 0260-volume.js |
| polar | 19584 | 1 | — | 0260-volume.js |
| regionExpr | 19587 | 6 | — | 0260-volume.js |
| regionNumeric | 19595 | 10 | — | 0260-volume.js |
| regionDigits | 19606 | 1 | — | 0260-volume.js |
| regionExact | 19612 | 1 | — | 0260-volume.js |
| regionIntegral | 19615 | 8 | — | 0260-volume.js |
| aboutValue | 19624 | 1 | — | 0260-volume.js |
| computeVolume | 19627 | 32 | — | 0260-volume.js |
| encOffer | 19662 | 9 | — | 0260-volume.js |
| computeSurface | 19673 | 71 | — | 0260-volume.js |
| encD | 19767 | 1 | — | 0260-volume.js |
| encGrid | 19769 | 5 | — | 0260-volume.js |
| encParts | 19775 | 22 | — | 0260-volume.js |
| encEdge | 19799 | 14 | — | 0260-volume.js |
| nearSimples | 19814 | 12 | — | 0260-volume.js |
| nearSimple | 19826 | 1 | — | 0260-volume.js |
| shiftSq | 19828 | 1 | — | 0260-volume.js |
| encValues | 19830 | 1 | — | 0260-volume.js |
| encRound | 19832 | 39 | — | 0260-volume.js |
| encRect | 19873 | 33 | — | 0260-volume.js |
| encSum | 19908 | 28 | — | 0260-volume.js |
| encNumeric | 19938 | 6 | — | 0260-volume.js |
| encText | 19945 | 12 | — | 0260-volume.js |
| encExpr | 19959 | 13 | — | 0260-volume.js |
| encIntegral | 19974 | 20 | — | 0260-volume.js |
| encRegion | 19997 | 34 | — | 0260-volume.js |
| computeEnclosed | 20032 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20122 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20123 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20136 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20148 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20169 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20171 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20271 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20344 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20361 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20361 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20363 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20371 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20386 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20394 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20400 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20435 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20445 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20457 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20541 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20547 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20556 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20635 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20637 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20646 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20671 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20702 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20768 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20788 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20801 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20812 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20813 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20819 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 20877 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 20878 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 20878 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 20879 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 20880 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 20881 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 20882 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 20919 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 20933 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 20934 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 20940 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 20964 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 20973 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21008 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21015 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21018 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21025 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21043 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21050 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21078 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21084 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21085 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21275 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21288 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21338 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21346 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21362 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21396 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21414 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21415 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21422 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21428 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21440 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21445 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21460 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21479 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21500 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21550 | 10 | — | 0290-3d-plot-1.js |
| labText | 21561 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21564 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21565 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21576 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21591 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21596 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21615 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21630 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21659 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21661 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21663 | 1 | — | 0290-3d-plot-1.js |
| digits | 21665 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21675 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21679 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21686 | 29 | — | 0290-3d-plot-1.js |
| digText | 21716 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21725 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21727 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21729 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21733 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21745 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21825 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21834 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21850 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21857 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22030 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22057 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22086 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22107 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22119 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22132 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22145 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22203 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22206 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22235 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22313 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22344 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22385 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22430 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22437 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22443 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22452 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22457 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22463 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22464 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22465 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22469 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22470 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22471 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22479 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22531 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22555 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22612 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22642 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22675 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22699 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22706 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22765 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22772 | 177 | — | 0300-3d-plot-2.js |
| matLook | 22983 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23002 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23045 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23048 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23049 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23051 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23055 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23061 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23176 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23225 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23245 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23380 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23393 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23450 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23571 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23736 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23779 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 23980 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24001 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24003 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24014 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24033 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24064 | 1 | — | 0310-3d-plot-3.js |
| pp | 24066 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24069 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24076 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24086 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24093 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24131 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24171 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24179 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24186 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24216 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24218 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24225 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24242 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24256 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24331 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24446 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24516 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24545 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24598 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24623 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24682 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24694 | 251 | — | 0310-3d-plot-3.js |
| modelData | 24946 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 24950 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25737 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25750 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25771 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25802 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26022 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26023 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26025 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26034 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26035 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26037 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26040 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26041 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26047 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26058 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26059 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26072 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26105 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26119 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26139 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26162 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26186 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26206 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26223 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26228 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26234 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26248 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26249 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26266 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26292 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26306 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26330 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26343 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26370 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 26914 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 26920 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 26924 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 26925 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 26926 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 26932 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 26951 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27009 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27013 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27019 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27027 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27040 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27245 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27302 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27305 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27308 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27309 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27310 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27336 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27343 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27355 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27364 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27384 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27407 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27413 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27417 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27436 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27474 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27518 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27552 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27554 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27555 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27561 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27563 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27575 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27588 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27600 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27611 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27630 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27643 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27665 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27672 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27684 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27689 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27734 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27762 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27777 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27825 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28073 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28098 | 14 | — | 0380-user-definitions.js |
| noteNames | 28113 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28132 | 8 | — | 0380-user-definitions.js |
| noArgument | 28141 | 1 | — | 0380-user-definitions.js |
| savedForm | 28143 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28148 | 30 | — | 0380-user-definitions.js |
| renameDef | 28182 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28193 | 5 | — | 0380-user-definitions.js |
| defsNow | 28231 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28237 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28253 | 1 | — | 0380-user-definitions.js |
| openDefs | 28254 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28409 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28417 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28436 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28464 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28474 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28475 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28484 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28495 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28505 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28549 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28570 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28582 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28595 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28608 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28609 | 28 | — | 0400-history-search-selection.js |
| selKey | 28642 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28643 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28667 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28692 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28700 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28729 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28736 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28750 | 15 | — | 0400-history-search-selection.js |
| selMore | 28765 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28838 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28843 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28855 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28856 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 28872 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 28881 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 28911 | 12 | — | 0410-memory-keys.js |
| memDecimal | 28925 | 7 | — | 0410-memory-keys.js |
| showMemory | 28932 | 12 | — | 0410-memory-keys.js |
| memOp | 28950 | 19 | memory | 0410-memory-keys.js |
| unitNow | 28970 | 1 | — | 0410-memory-keys.js |
| memRecall | 28979 | 3 | — | 0410-memory-keys.js |
| memAdd | 28984 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_232 | 29055 | 11 | — | 0420-what-is-new.js |
| NEWS_231 | 29066 | 14 | — | 0420-what-is-new.js |
| NEWS_23 | 29080 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29097 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29102 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29119 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29129 | 5 | — | 0420-what-is-new.js |
| CARDS | 29136 | 8 | — | 0420-what-is-new.js |
| tryTextbook | 29145 | 5 | — | 0420-what-is-new.js |
| closeNews | 29152 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29153 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29197 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29220 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29221 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29224 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29235 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29237 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29265 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29271 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29279 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29284 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29293 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29343 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29345 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29361 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29371 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29381 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29389 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29391 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29412 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29434 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29452 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29461 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29478 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29481 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29487 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29496 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29506 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29517 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29542 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29546 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29553 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29574 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29575 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29589 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29595 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29601 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29616 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29720 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29727 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29755 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29761 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29770 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29777 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29784 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29790 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29795 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29800 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29801 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29802 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29811 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29816 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29827 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29834 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29858 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29861 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 29878 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 29909 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 29919 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 29924 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 29927 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 29930 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 29934 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 29945 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 29964 | 220 | — | 0440-everyday-calculations.js |
| showTable | 30186 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30203 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30205 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30213 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30217 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30224 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30233 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30240 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30247 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30270 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30271 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30275 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30287 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30301 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30363 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30396 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30483 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30500 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30505 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30511 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30549 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30551 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30553 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30556 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30563 | 1 | — | 0440-everyday-calculations.js |
| grown | 30566 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30568 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30648 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30650 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30690 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30697 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30699 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30700 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30702 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30704 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30706 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30709 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30713 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30713 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30715 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30716 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30717 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30719 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30721 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30734 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30738 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30739 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30743 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30802 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30812 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30822 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 30920 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 30994 | 47 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31043 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31120 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31164 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31174 | 56 | — | 0445-everyday-calculations-2.js |
| eraOf | 31234 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31241 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31243 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31263 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31264 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31265 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31267 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31270 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31271 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31317 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31332 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31336 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31342 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31348 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31395 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31411 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31413 | 5 | — | 0460-statistics-1.js |
| statNum | 31419 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31434 | 5 | — | 0460-statistics-1.js |
| statVal | 31443 | 4 | — | 0460-statistics-1.js |
| statPlain | 31455 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31466 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31478 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31490 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31503 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31510 | 4 | — | 0460-statistics-1.js |
| statMedian | 31520 | 1 | — | 0460-statistics-1.js |
| statSum | 31524 | 5 | — | 0460-statistics-1.js |
| statOne | 31530 | 17 | — | 0460-statistics-1.js |
| allSame | 31550 | 1 | — | 0460-statistics-1.js |
| statLine | 31553 | 17 | — | 0460-statistics-1.js |
| statR2 | 31572 | 10 | — | 0460-statistics-1.js |
| statModels | 31583 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31700 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31714 | 1 | — | 0460-statistics-1.js |
| notePut | 31715 | 1 | — | 0460-statistics-1.js |
| noteSum | 31716 | 1 | — | 0460-statistics-1.js |
| cellPut | 31719 | 1 | — | 0460-statistics-1.js |
| cellSum | 31720 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31721 | 21 | — | 0460-statistics-1.js |
| slipKey | 31770 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31772 | 155 | — | 0460-statistics-1.js |
| importDecode | 31944 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 31962 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 31983 | 7 | — | 0460-statistics-1.js |
| importParse | 31991 | 33 | — | 0460-statistics-1.js |
| importFailText | 32024 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32038 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32053 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32129 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32153 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32159 | 2 | — | 0460-statistics-1.js |
| noteWord | 32163 | 1 | — | 0460-statistics-1.js |
| noteUses | 32165 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32179 | 685 | statImport | 0460-statistics-1.js |
| statLgamma | 32869 | 9 | — | 0470-statistics-2.js |
| DISTS | 32879 | 7 | — | 0470-statistics-2.js |
| distCheck | 32888 | 7 | — | 0470-statistics-2.js |
| distPdf | 32896 | 14 | — | 0470-statistics-2.js |
| distMoments | 32931 | 7 | — | 0470-statistics-2.js |
| distRange | 32938 | 8 | — | 0470-statistics-2.js |
| distExpr | 32952 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 32967 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 32987 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33030 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33058 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33074 | 8 | — | 0470-statistics-2.js |
| tickNum | 33082 | 1 | — | 0470-statistics-2.js |
| binStep | 33086 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33097 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33099 | 1 | — | 0470-statistics-2.js |
| statsNow | 33105 | 1 | — | 0470-statistics-2.js |
| statsWith | 33112 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33124 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33147 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33161 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 33915 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 33921 | 5 | — | 0470-statistics-2.js |
| unitKind | 33939 | 1 | — | 0470-statistics-2.js |
| convUnits | 33942 | 1 | — | 0470-statistics-2.js |
| unitShort | 33944 | 1 | — | 0470-statistics-2.js |
| unitName | 33946 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 33948 | 1 | — | 0470-statistics-2.js |
| unitKindName | 33949 | 1 | — | 0470-statistics-2.js |
| unitGroup | 33951 | 1 | — | 0470-statistics-2.js |
| unitBeside | 33953 | 4 | — | 0470-statistics-2.js |
| plainText | 33963 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 33965 | 6 | — | 0470-statistics-2.js |
| currencySign | 33972 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 33979 | 5 | — | 0470-statistics-2.js |
| unitFlag | 33985 | 1 | — | 0470-statistics-2.js |
| usualUnits | 33987 | 2 | — | 0470-statistics-2.js |
| lastUnits | 33990 | 1 | — | 0470-statistics-2.js |
| unitParts | 33992 | 13 | — | 0470-statistics-2.js |
| unitWords | 34006 | 1 | — | 0470-statistics-2.js |
| unitFind | 34008 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34030 | 33 | — | 0470-statistics-2.js |
| openConverter | 34065 | 5 | — | 0470-statistics-2.js |
| convertPane | 34077 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34084 | 258 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34546 | 6 | — | 0480-tools-1.js |
| toolTexts | 34557 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34570 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34579 | 4 | — | 0480-tools-1.js |
| toolMoment | 34588 | 1 | — | 0480-tools-1.js |
| toolCopy | 34589 | 1 | — | 0480-tools-1.js |
| toolKeep | 34590 | 1 | — | 0480-tools-1.js |
| toolMemo | 34592 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34593 | 1 | — | 0480-tools-1.js |
| itApi | 34594 | 8 | — | 0480-tools-1.js |
| loadCAD | 34603 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34609 | 4 | — | 0480-tools-1.js |
| cadApi | 34613 | 12 | — | 0480-tools-1.js |
| openCAD | 34625 | 4 | — | 0480-tools-1.js |
| pickCad | 34631 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34656 | 8 | — | 0480-tools-1.js |
| cadArrived | 34664 | 26 | — | 0480-tools-1.js |
| loadAR | 34691 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34694 | 4 | — | 0480-tools-1.js |
| arApi | 34700 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34707 | 3 | — | 0480-tools-1.js |
| loadTech | 34713 | 4 | — | 0480-tools-1.js |
| jsonOf | 34717 | 1 | — | 0480-tools-1.js |
| techApi | 34718 | 23 | — | 0480-tools-1.js |
| openTech | 34741 | 3 | — | 0480-tools-1.js |
| openToolLine | 34745 | 1 | — | 0480-tools-1.js |
| itKindOf | 34750 | 17 | — | 0480-tools-1.js |
| itWork | 34767 | 4 | — | 0480-tools-1.js |
| itPreview | 34772 | 8 | — | 0480-tools-1.js |
| itCommit | 34781 | 13 | — | 0480-tools-1.js |
| updateItBand | 34797 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34813 | 3 | — | 0480-tools-1.js |
| useTool | 34816 | 11 | — | 0480-tools-1.js |
| toolRow | 34827 | 5 | — | 0480-tools-1.js |
| openTools | 34833 | 59 | — | 0480-tools-1.js |
| PH_CATS | 34901 | 2 | — | 0480-tools-1.js |
| PV | 34904 | 23 | — | 0480-tools-1.js |
| PHYS | 34929 | 146 | — | 0480-tools-1.js |
| typedSig | 35077 | 8 | — | 0480-tools-1.js |
| sigRound | 35089 | 17 | — | 0480-tools-1.js |
| unitShow | 35107 | 1 | — | 0480-tools-1.js |
| supNum | 35108 | 1 | — | 0480-tools-1.js |
| unitDim | 35111 | 8 | — | 0480-tools-1.js |
| closedExpr | 35122 | 1 | — | 0480-tools-1.js |
| physValue | 35123 | 16 | — | 0480-tools-1.js |
| physParse | 35140 | 6 | — | 0480-tools-1.js |
| physAsk | 35159 | 1 | — | 0480-tools-1.js |
| physGate | 35161 | 21 | — | 0480-tools-1.js |
| physSolve | 35182 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35234 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35431 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35432 | 1 | — | 0480-tools-1.js |
| prRng | 35435 | 5 | — | 0480-tools-1.js |
| prGcd | 35440 | 1 | — | 0480-tools-1.js |
| prQ | 35441 | 1 | — | 0480-tools-1.js |
| prQtext | 35442 | 1 | — | 0480-tools-1.js |
| prPoly | 35445 | 9 | — | 0480-tools-1.js |
| prMake | 35455 | 75 | — | 0480-tools-1.js |
| prSteps | 35531 | 1 | — | 0480-tools-1.js |
| prAsk | 35532 | 6 | — | 0480-tools-1.js |
| prAnswer | 35539 | 8 | — | 0480-tools-1.js |
| prParts | 35548 | 7 | — | 0480-tools-1.js |
| prJudge | 35556 | 23 | — | 0480-tools-1.js |
| prHint | 35580 | 11 | — | 0480-tools-1.js |
| prRedo | 35591 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35592 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35593 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35597 | 2 | — | 0480-tools-1.js |
| prIsIT | 35599 | 1 | — | 0480-tools-1.js |
| prSub | 35600 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35601 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35602 | 76 | — | 0480-tools-1.js |
| prAskIT | 35678 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35704 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35716 | 18 | — | 0480-tools-1.js |
| prHintIT | 35735 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35763 | 32 | — | 0480-tools-1.js |
| itGoName | 35911 | 6 | — | 0490-tools-2.js |
| itGo | 35917 | 4 | — | 0490-tools-2.js |
| itIndexInto | 35922 | 23 | — | 0490-tools-2.js |
| openITIndex | 35945 | 12 | — | 0490-tools-2.js |
| prPrintPage | 35959 | 13 | — | 0490-tools-2.js |
| prPrint | 35972 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 35982 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36092 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36176 | 1 | — | 0490-tools-2.js |
| cardOf | 36185 | 1 | — | 0490-tools-2.js |
| levelName | 36186 | 1 | — | 0490-tools-2.js |
| openLearn | 36187 | 31 | — | 0490-tools-2.js |
| cardGraph | 36219 | 37 | — | 0490-tools-2.js |
| cardExample | 36260 | 18 | — | 0490-tools-2.js |
| cardSection | 36278 | 1 | — | 0490-tools-2.js |
| symLearned | 36295 | 1 | — | 0490-tools-2.js |
| symDictInto | 36296 | 25 | — | 0490-tools-2.js |
| symExample | 36325 | 7 | — | 0490-tools-2.js |
| symSlider | 36333 | 28 | — | 0490-tools-2.js |
| openSymCard | 36362 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36389 | 33 | — | 0490-tools-2.js |
| openCard | 36423 | 34 | — | 0490-tools-2.js |
| autoArgs | 36458 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36459 | 27 | — | 0490-tools-2.js |
| keyWhere | 36490 | 8 | — | 0490-tools-2.js |
| howShown | 36498 | 1 | — | 0490-tools-2.js |
| howGo | 36499 | 1 | — | 0490-tools-2.js |
| howRow | 36500 | 9 | — | 0490-tools-2.js |
| cardForLine | 36510 | 24 | — | 0490-tools-2.js |
| cardKeys | 36535 | 1 | — | 0490-tools-2.js |
| cardHow | 36540 | 7 | — | 0490-tools-2.js |
| lsE | 36548 | 1 | — | 0490-tools-2.js |
| lsS | 36549 | 1 | — | 0490-tools-2.js |
| ownText | 36551 | 1 | — | 0490-tools-2.js |
| lessonFill | 36562 | 10 | — | 0490-tools-2.js |
| prHow | 36574 | 1 | — | 0490-tools-2.js |
| unitSheet | 36577 | 10 | — | 0490-tools-2.js |
| newestLine | 36590 | 1 | — | 0490-tools-2.js |
| openToolId | 36591 | 1 | — | 0490-tools-2.js |
| open3dTry | 36599 | 7 | — | 0490-tools-2.js |
| needLine | 36606 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36607 | 36 | — | 0490-tools-2.js |
| openAppCard | 36643 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36662 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36667 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36675 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36687 | 8 | — | 0500-lists.js |
| openLists | 36695 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36719 | 2 | — | 0510-result-actions.js |
| copyActs | 36721 | 1 | — | 0510-result-actions.js |
| valueSheet | 36722 | 6 | — | 0510-result-actions.js |
| resultSheet | 36736 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36749 | 7 | — | 0510-result-actions.js |
| keepResult | 36764 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36774 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 36950 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37158 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37200 | 1 | — | 0520-settings.js |
| updateChips | 37201 | 12 | — | 0520-settings.js |
| fitBar | 37221 | 6 | — | 0520-settings.js |
| fitEntry | 37246 | 28 | — | 0520-settings.js |
| fieldInSight | 37276 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37286 | 10 | — | 0520-settings.js |
| precisionOther | 37297 | 6 | — | 0520-settings.js |
| cycle | 37303 | 7 | — | 0520-settings.js |
| quickNow | 37314 | 1 | — | 0520-settings.js |
| quickSheet | 37315 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37337 | 6 | — | 0520-settings.js |
| saveSettings | 37348 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37366 | 5 | — | 0530-about.js |
| shareApp | 37372 | 6 | — | 0530-about.js |
| sendFeedback | 37380 | 9 | — | 0530-about.js |
| openAbout | 37389 | 53 | — | 0530-about.js |
| loadLicenses | 37443 | 10 | — | 0530-about.js |
| openLicenses | 37453 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37482 | 1 | — | 0540-pro.js |
| proPrompt | 37488 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37525 | 5 | — | 0540-pro.js |
| openTerms | 37533 | 1 | — | 0540-pro.js |
| cautionLine | 37539 | 4 | — | 0540-pro.js |
| joinSentences | 37544 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37549 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37561 | 1 | — | 0540-pro.js |
| PRO_LINE | 37563 | 24 | — | 0540-pro.js |
| PRO_INFO | 37588 | 32 | — | 0540-pro.js |
| proFeatures | 37624 | 7 | — | 0540-pro.js |
| proIco | 37654 | 6 | — | 0540-pro.js |
| freeFeatures | 37661 | 6 | — | 0540-pro.js |
| openPro | 37667 | 7 | — | 0540-pro.js |
| proStrip | 37678 | 18 | — | 0540-pro.js |
| fillPro | 37696 | 78 | — | 0540-pro.js |
| buyPro | 37774 | 4 | — | 0540-pro.js |
| restorePro | 37778 | 5 | — | 0540-pro.js |
| proChanged | 37784 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37800 | 30 | — | 0550-export.js |
| plainNumber | 37835 | 4 | — | 0550-export.js |
| clearHistImport | 37847 | 4 | histImport | 0550-export.js |
| importHistory | 37851 | 6 | histImport | 0550-export.js |
| csvContext | 37872 | 6 | — | 0550-export.js |
| readContext | 37878 | 13 | — | 0550-export.js |
| mapSnapshot | 37891 | 1 | — | 0550-export.js |
| fitFormOk | 37896 | 1 | — | 0550-export.js |
| histArith | 37897 | 1 | — | 0550-export.js |
| histValueOk | 37898 | 1 | — | 0550-export.js |
| saysExact | 37901 | 1 | — | 0550-export.js |
| keptValueOk | 37902 | 1 | — | 0550-export.js |
| histDec | 37910 | 1 | — | 0550-export.js |
| histKindCell | 37918 | 1 | — | 0550-export.js |
| histValueCell | 37926 | 1 | — | 0550-export.js |
| histSolFits | 37929 | 9 | — | 0550-export.js |
| histValueFits | 37941 | 21 | — | 0550-export.js |
| histToolFromFile | 37966 | 15 | — | 0550-export.js |
| exprForm | 37985 | 1 | — | 0550-export.js |
| histKeyExpr | 37986 | 1 | — | 0550-export.js |
| histFromComma | 37988 | 7 | — | 0550-export.js |
| histFromFile | 37999 | 6 | — | 0550-export.js |
| histExprFromFile | 38008 | 4 | — | 0550-export.js |
| histMinute | 38014 | 1 | — | 0550-export.js |
| histFileSame | 38027 | 23 | — | 0550-export.js |
| histAnswerKey | 38053 | 6 | — | 0550-export.js |
| histSameLine | 38062 | 2 | — | 0550-export.js |
| renumberRead | 38068 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38083 | 6 | — | 0550-export.js |
| parseHistoryFile | 38090 | 98 | — | 0550-export.js |
| histCsvKey | 38213 | 1 | — | 0550-export.js |
| readHistoryFile | 38222 | 85 | histPinned | 0550-export.js |
| historyFileText | 38311 | 1 | — | 0550-export.js |
| exportHistory | 38314 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38338 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38343 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38351 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38361 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38367 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38376 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38394 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38424 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38447 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38459 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38470 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38508 | 7 | — | 0570-back-pause.js |
| resetKeys | 38519 | 5 | — | 0570-back-pause.js |
| resetSheet | 38524 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38549 | 12 | — | 0570-back-pause.js |
| undoReady | 38563 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38567 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38569 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38572 | 7 | — | 0570-back-pause.js |
| resetAll | 38579 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38609 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38618 | 23 | — | 0570-back-pause.js |
| defsOf | 38641 | 1 | — | 0570-back-pause.js |
| namesGone | 38643 | 10 | — | 0570-back-pause.js |
| putBackLater | 38656 | 7 | — | 0570-back-pause.js |
| lostSheet | 38665 | 10 | — | 0570-back-pause.js |
| resetUndo | 38675 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38736 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38745 | 4 | — | 0570-back-pause.js |
| plainObj | 38749 | 1 | — | 0570-back-pause.js |
| keptInner | 38751 | 1 | — | 0570-back-pause.js |
| nameOk | 38753 | 1 | — | 0570-back-pause.js |
| textOk | 38754 | 1 | — | 0570-back-pause.js |
| defVarOk | 38755 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38756 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38759 | 2 | — | 0570-back-pause.js |
| backupValue | 38762 | 57 | — | 0570-back-pause.js |
| backupCheck | 38822 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 38871 | 4 | — | 0570-back-pause.js |
| utf8Size | 38896 | 10 | — | 0570-back-pause.js |
| megabytes | 38906 | 1 | — | 0570-back-pause.js |
| groupedInt | 38907 | 1 | — | 0570-back-pause.js |
| backupOver | 38909 | 35 | — | 0570-back-pause.js |
| backupData | 38945 | 24 | — | 0570-back-pause.js |
| backupExport | 38969 | 31 | — | 0570-back-pause.js |
| backupSaved | 39001 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39015 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39033 | 13 | — | 0570-back-pause.js |
| backupArrived | 39047 | 7 | — | 0570-back-pause.js |
| backupSheet | 39055 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39085 | 1 | — | 0570-back-pause.js |
| defineEach | 39087 | 13 | — | 0570-back-pause.js |
| backupApply | 39100 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39151 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39152 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39185 | 3 | — | 0580-boot.js |
| activeSkin | 39188 | 1 | — | 0580-boot.js |
| skinFace | 39190 | 6 | — | 0580-boot.js |
| openSettingAt | 39197 | 8 | — | 0580-boot.js |
| openThemes | 39206 | 5 | — | 0580-boot.js |
| closeSkinTip | 39216 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39217 | 21 | skinTip | 0580-boot.js |
| tellBars | 39241 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39251 | 7 | — | 0580-boot.js |
| addKeyHint | 39259 | 4 | — | 0580-boot.js |
| syncKeyHints | 39263 | 6 | — | 0580-boot.js |
| fitKeyHints | 39271 | 13 | — | 0580-boot.js |
| applyTheme | 39285 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39316 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39341 | 19 | — | 0580-boot.js |
| chooseLanguage | 39363 | 5 | — | 0580-boot.js |
| langAutoLabel | 39369 | 5 | — | 0580-boot.js |
| langAutoNote | 39374 | 1 | — | 0580-boot.js |
| setLanguage | 39375 | 27 | — | 0580-boot.js |
| laterScript | 39431 | 23 | — | 0580-boot.js |
| holdTaps | 39456 | 18 | — | 0580-boot.js |
| readKatex | 39475 | 19 | — | 0580-boot.js |
| afterStart | 39495 | 1 | — | 0580-boot.js |
| boot | 39496 | 33 | — | 0580-boot.js |
| startEngine | 39531 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39533 | 45 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39578 | 7 | — | 0580-boot.js |
