# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 39,782、ページの関数の一番上の関数 1,827、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 25077 | 786 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 33320 | 750 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 32315 | 708 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 26497 | 534 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| commitWork | 6011 | 270 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| buildConverter | 34243 | 260 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| modelOverlay | 24821 | 251 | 3D plot | 0310-3d-plot-3.js |
| openSections | 27952 | 247 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| simpleTool | 30093 | 223 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openPlot | 15144 | 213 | sliders (1.15.0) | 0190-sliders.js |
| openSettings | 37108 | 208 | settings | 0520-settings.js |
| curveSolidShape | 18529 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openProfileTool | 27167 | 202 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 23906 | 196 | 3D plot | 0310-3d-plot-3.js |
| openWhole | 9998 | 191 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 21212 | 189 | 3D plot | 0290-3d-plot-1.js |
| openPhysicsTool | 35397 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 22899 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 21984 | 170 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 18752 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 12522 | 161 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| liquidMesh | 23698 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 31908 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 28388 | 154 | user definitions | 0380-user-definitions.js |
| buildVolume3d | 19316 | 146 | volume (3D graph) | 0260-volume.js |
| PHYS | 35092 | 146 | tools | 0480-tools-1.js |
| revShells | 18008 | 145 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildRevolution | 18272 | 143 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| casTry | 5307 | 142 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| setupPlotGestures | 15848 | 134 | sliders (1.15.0) | 0190-sliders.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 12692 | 20 | 18 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1953 | 8 | 10 | addToolLine, commitWork, keepResultLine, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2948 | 17 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| histNo | 1774 | 10 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 11740 | 40 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1960 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2453 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| ratesTime | 28569 | 5 | 3 | autoUpdateRates, openRates, tryEngine |
| olderLeft | 9106 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2915 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 28682 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 32187 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1957 | 61 | 2 | keepLine, releaseKept |
| histSel | 1934 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1962 | 8 | 2 | liveCell, liveCellOff |
| page | 2244 | 8 | 2 | setPage, settingsChanged |
| sugData | 13884 | 6 | 2 | buildSugData, invalidateCatalogs |
| memory | 1936 | 5 | 2 | memAdd, memOp |
| backupTip | 39308 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1934 | 4 | 2 | closeNews, showNews |
| fromBand | 1963 | 4 | 2 | hideFromBand, showFromBand |
| committing | 5933 | 4 | 2 | commit, commitWork |
| stopping | 5933 | 4 | 2 | commit, commitWork |
| ansLater | 584 | 3 | 2 | ansAgain, ansBack |
| skinTip | 39373 | 3 | 2 | closeSkinTip, maybeSkinTip |
| toastTimer | 352 | 2 | 2 | hideToast, toast |
| histQuery | 1934 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1962 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 2033 | 2 | 2 | autoFold, foldKeys |
| refitT | 917 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 1003 | 1 | 2 | openSettings, saveSettings |
| livePending | 1961 | 1 | 2 | exprChanged, showPreview |
| previewAgain | 3748 | 1 | 2 | runPreview, stopPreview |
| commitWaiting | 5933 | 1 | 2 | commitWork, tryEngine |
| nextOpts | 13205 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 13884 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 38002 | 1 | 2 | clearHistImport, importHistory |
| savingWhat | 38616 | 1 | 2 | fileSaved, saveText |
| S | 966 | 81 | 1 | openSettings |
| NF | 1035 | 46 | 1 | applyNumFmt |
| commaMode | 1035 | 31 | 1 | applyNumFmt |
| engineReady | 3748 | 13 | 1 | tryEngine |
| ansNos | 1792 | 10 | 1 | setAnsNos |
| PRO | 1332 | 6 | 1 | proChanged |
| dualKeys | 2453 | 6 | 1 | applyDualKeys |
| keysFolded | 2497 | 6 | 1 | foldKeys |
| rpnKeys | 2408 | 5 | 1 | buildKeypad |
| histTouching | 1976 | 4 | 1 | histTouchEnd |
| digitsSeen | 29502 | 4 | 1 | digitsMark |
| histReveal | 1966 | 3 | 1 | revealHistLine |
| pinch | 2093 | 3 | 1 | bindPinch |
| engineName | 37514 | 3 | 1 | tryEngine |
| ansFromPage | 594 | 2 | 1 | setAnsFromPage |
| liveRes | 1961 | 2 | 1 | showPreview |
| progEl | 2625 | 2 | 1 | progBand |
| rpnEl | 2825 | 2 | 1 | rpnPaint |
| previewTimer | 3748 | 2 | 1 | exprChanged |
| busyTimer | 5933 | 2 | 1 | commitWork |
| flashTimer | 6304 | 2 | 1 | flashRecorded |
| iRad | 16262 | 2 | 1 | computeCurveSolid |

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
| setAnsFromPage | 600 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 895 | 1 | — | 0040-settings.js |
| clampText | 896 | 1 | — | 0040-settings.js |
| textFactor | 897 | 1 | — | 0040-settings.js |
| textScale | 898 | 1 | — | 0040-settings.js |
| histScale | 899 | 1 | — | 0040-settings.js |
| wrapMode | 907 | 1 | — | 0040-settings.js |
| wrapChars | 908 | 1 | — | 0040-settings.js |
| applyWrap | 909 | 5 | — | 0040-settings.js |
| applyTextSize | 918 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 934 | 5 | refitT | 0040-settings.js |
| setTextFactor | 941 | 8 | — | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 1017 | 4 | — | 0050-number-format.js |
| localeFormat | 1024 | 11 | — | 0050-number-format.js |
| groupLike | 1042 | 14 | — | 0050-number-format.js |
| applyNumFmt | 1057 | 6 | NF, commaMode | 0050-number-format.js |
| mapSeps | 1099 | 14 | — | 0050-number-format.js |
| isDigit | 1113 | 1 | — | 0050-number-format.js |
| dotInComma | 1115 | 1 | — | 0050-number-format.js |
| ungroupDots | 1121 | 5 | — | 0050-number-format.js |
| unApart | 1129 | 1 | — | 0050-number-format.js |
| toInternal | 1130 | 12 | — | 0050-number-format.js |
| basedPoint | 1143 | 1 | — | 0050-number-format.js |
| toDisplay | 1148 | 1 | — | 0050-number-format.js |
| answerDisplay | 1150 | 1 | — | 0050-number-format.js |
| withSigns | 1151 | 7 | — | 0050-number-format.js |
| displayed | 1158 | 8 | — | 0050-number-format.js |
| mathSource | 1183 | 13 | — | 0050-number-format.js |
| commaMath | 1197 | 17 | — | 0050-number-format.js |
| decSign | 1215 | 1 | — | 0050-number-format.js |
| digitSpaces | 1227 | 27 | — | 0050-number-format.js |
| groupedRun | 1257 | 11 | — | 0050-number-format.js |
| barsProblem | 1271 | 5 | — | 0050-number-format.js |
| givenExpr | 1278 | 4 | — | 0050-number-format.js |
| formatProblem | 1283 | 37 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1333 | 8 | — | 0060-pro.js |
| proOffered | 1341 | 1 | — | 0060-pro.js |
| hasPro | 1342 | 1 | — | 0060-pro.js |
| proGate | 1413 | 6 | — | 0060-pro.js |
| maxPrecision | 1419 | 1 | — | 0060-pro.js |
| try3dLeft | 1429 | 4 | — | 0060-pro.js |
| can3d | 1433 | 1 | — | 0060-pro.js |
| may3d | 1435 | 1 | — | 0060-pro.js |
| open3dOk | 1437 | 6 | — | 0060-pro.js |
| startTry3d | 1443 | 6 | — | 0060-pro.js |
| endTry3d | 1450 | 7 | — | 0060-pro.js |
| showTry3d | 1457 | 1 | — | 0060-pro.js |
| trycadLeft | 1462 | 1 | — | 0060-pro.js |
| trycadMark | 1466 | 1 | — | 0060-pro.js |
| trycadWasOn | 1467 | 1 | — | 0060-pro.js |
| cadOk | 1468 | 12 | — | 0060-pro.js |
| endTrycad | 1480 | 6 | — | 0060-pro.js |
| left3d | 1488 | 6 | — | 0060-pro.js |
| reviewApi | 1518 | 4 | — | 0060-pro.js |
| reviewRec | 1522 | 1 | — | 0060-pro.js |
| installTime | 1530 | 6 | — | 0060-pro.js |
| reviewWhy | 1537 | 22 | — | 0060-pro.js |
| reviewMoment | 1560 | 6 | — | 0060-pro.js |
| askReview | 1566 | 6 | — | 0060-pro.js |
| reviewNote | 1572 | 1 | — | 0060-pro.js |
| noteUse | 1578 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1583 | 9 | — | 0060-pro.js |
| reviewDone | 1593 | 7 | — | 0060-pro.js |
| decimalsOnly | 1607 | 1 | — | 0060-pro.js |
| withFraction | 1609 | 1 | — | 0060-pro.js |
| optsFor | 1610 | 4 | — | 0060-pro.js |
| addNotes | 1617 | 4 | — | 0060-pro.js |
| exactBeside | 1624 | 4 | — | 0060-pro.js |
| plainerForms | 1628 | 19 | — | 0060-pro.js |
| engineOpts | 1647 | 7 | — | 0060-pro.js |
| timeLimit | 1679 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1697 | 14 | — | 0070-history.js |
| histLineCheck | 1739 | 16 | — | 0070-history.js |
| validAnsNo | 1755 | 1 | — | 0070-history.js |
| histNoOf | 1773 | 1 | — | 0070-history.js |
| numberLines | 1776 | 6 | histNo | 0070-history.js |
| ansSkip | 1791 | 1 | — | 0070-history.js |
| setAnsNos | 1800 | 4 | ansNos | 0070-history.js |
| ansOf | 1806 | 13 | — | 0070-history.js |
| ansFollowHistory | 1821 | 9 | — | 0070-history.js |
| ansOfNow | 1831 | 7 | — | 0070-history.js |
| keepAsAns | 1840 | 15 | — | 0070-history.js |
| ansAgain | 1855 | 22 | ansLater | 0070-history.js |
| ansNowIndex | 1878 | 6 | — | 0070-history.js |
| ansNowAt | 1885 | 6 | — | 0070-history.js |
| toAsk | 1906 | 1 | — | 0070-history.js |
| askUses | 1907 | 16 | — | 0070-history.js |
| saveHistoryNow | 1924 | 1 | — | 0070-history.js |
| trimHistory | 1927 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1987 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1993 | 1 | — | 0080-elements-1.js |
| histUser | 1994 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1995 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 2021 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 2036 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 2047 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 2069 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 2075 | 5 | — | 0080-elements-1.js |
| pinchBusy | 2094 | 1 | — | 0080-elements-1.js |
| pinchApply | 2097 | 9 | — | 0080-elements-1.js |
| freezeLong | 2110 | 9 | — | 0080-elements-1.js |
| thawLong | 2119 | 1 | — | 0080-elements-1.js |
| bindPinch | 2120 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 2230 | 1 | — | 0080-elements-1.js |
| makeKey | 2269 | 46 | — | 0080-elements-1.js |
| bindPress | 2318 | 25 | — | 0080-elements-1.js |
| openVarPop | 2346 | 12 | — | 0080-elements-1.js |
| placeVarPop | 2358 | 6 | — | 0080-elements-1.js |
| closeVarPop | 2364 | 1 | — | 0080-elements-1.js |
| symPage | 2368 | 23 | — | 0080-elements-1.js |
| symFields | 2392 | 12 | — | 0080-elements-1.js |
| buildKeypad | 2409 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2455 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2478 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2479 | 12 | — | 0080-elements-1.js |
| foldKeys | 2498 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2514 | 35 | — | 0080-elements-1.js |
| setPage | 2549 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2562 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2575 | 9 | — | 0080-elements-1.js |
| progOn | 2595 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2596 | 4 | — | 0080-elements-1.js |
| progType | 2601 | 7 | — | 0080-elements-1.js |
| progInt | 2609 | 5 | — | 0080-elements-1.js |
| progParts | 2614 | 11 | — | 0080-elements-1.js |
| progBand | 2626 | 10 | progEl | 0080-elements-1.js |
| progSave | 2636 | 1 | — | 0080-elements-1.js |
| rpnClean | 2652 | 10 | — | 0080-elements-1.js |
| rpnItem | 2663 | 8 | — | 0080-elements-1.js |
| rpnLine | 2672 | 1 | — | 0080-elements-1.js |
| rpnFill | 2674 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2681 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2688 | 1 | — | 0080-elements-1.js |
| rpnSave | 2690 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2691 | 1 | — | 0080-elements-1.js |
| rpnKey | 2695 | 7 | — | 0080-elements-1.js |
| rpnArg | 2705 | 14 | — | 0080-elements-1.js |
| rpnWork | 2722 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2732 | 1 | — | 0080-elements-1.js |
| rpnTake | 2733 | 16 | — | 0080-elements-1.js |
| rpnOp | 2749 | 25 | — | 0080-elements-1.js |
| rpnEnter | 2774 | 11 | — | 0080-elements-1.js |
| rpnSwap | 2785 | 11 | — | 0080-elements-1.js |
| rpnDrop | 2796 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2802 | 7 | — | 0080-elements-1.js |
| rpnShown | 2813 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2826 | 29 | rpnEl | 0080-elements-1.js |
| fitRpn | 2855 | 1 | — | 0080-elements-1.js |
| openProgKeys | 2858 | 6 | — | 0080-elements-1.js |
| progRefresh | 2865 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2870 | 37 | — | 0080-elements-1.js |
| offerUndo | 2916 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2921 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2939 | 6 | — | 0080-elements-1.js |
| nfOpts | 2949 | 1 | — | 0080-elements-1.js |
| tgt | 2953 | 1 | — | 0080-elements-1.js |
| boxed | 2953 | 1 | — | 0080-elements-1.js |
| targetChanged | 2956 | 1 | — | 0080-elements-1.js |
| boxSelected | 2958 | 1 | — | 0080-elements-1.js |
| stepOver | 2960 | 1 | — | 0080-elements-1.js |
| insert | 2961 | 34 | — | 0080-elements-1.js |
| naturalKey | 3000 | 17 | — | 0080-elements-1.js |
| naturalMove | 3019 | 11 | — | 0080-elements-1.js |
| mlOn | 3038 | 1 | — | 0080-elements-1.js |
| mlSetup | 3049 | 31 | — | 0080-elements-1.js |
| mlTakeFocus | 3080 | 1 | — | 0080-elements-1.js |
| mlDrawn | 3082 | 1 | — | 0080-elements-1.js |
| mlFromField | 3086 | 22 | — | 0080-elements-1.js |
| mlPlain | 3108 | 5 | — | 0080-elements-1.js |
| mlChanged | 3115 | 9 | — | 0080-elements-1.js |
| mlText | 3124 | 1 | — | 0080-elements-1.js |
| mlKeyboard | 3125 | 2 | — | 0080-elements-1.js |
| mlWords | 3128 | 5 | — | 0080-elements-1.js |
| mlInsert | 3134 | 14 | — | 0080-elements-1.js |
| mlAction | 3149 | 8 | — | 0080-elements-1.js |
| action | 3157 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 3247 | 13 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 3366 | 14 | — | 0080-elements-1.js |
| autosize | 3380 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3402 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3409 | 15 | — | 0080-elements-1.js |
| revealX | 3424 | 15 | — | 0080-elements-1.js |
| fitKeyTabs | 3447 | 20 | — | 0085-key-tabs-fit.js |
| lowScreen | 3482 | 1 | — | 0085-key-tabs-fit.js |
| fitLowKeys | 3483 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3519 | 1 | — | 0086-key-modes.js |
| kmParen | 3521 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3527 | 5 | — | 0086-key-modes.js |
| kmBuild | 3532 | 12 | — | 0086-key-modes.js |
| firstModes | 3553 | 5 | — | 0086-key-modes.js |
| kmTitle | 3566 | 1 | — | 0086-key-modes.js |
| kmChoose | 3567 | 5 | — | 0086-key-modes.js |
| kmSet | 3572 | 4 | — | 0086-key-modes.js |
| kmSync | 3577 | 23 | — | 0086-key-modes.js |
| kmLeave | 3601 | 1 | — | 0086-key-modes.js |
| focusExpr | 3602 | 11 | — | 0090-elements-2.js |
| normalizeJa | 3616 | 10 | — | 0090-elements-2.js |
| normalizeExpr | 3636 | 9 | — | 0090-elements-2.js |
| givenRead | 3652 | 61 | — | 0090-elements-2.js |
| stopped | 3714 | 1 | — | 0090-elements-2.js |
| partOnly | 3716 | 14 | — | 0090-elements-2.js |
| leftOver | 3731 | 4 | — | 0090-elements-2.js |
| normalizeField | 3738 | 7 | — | 0090-elements-2.js |
| draftNow | 3750 | 1 | — | 0090-elements-2.js |
| noteField | 3755 | 9 | — | 0090-elements-2.js |
| stepField | 3764 | 13 | — | 0090-elements-2.js |
| syncTyping | 3816 | 1 | — | 0090-elements-2.js |
| widthsNow | 3821 | 1 | — | 0090-elements-2.js |
| exprChanged | 3824 | 22 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3848 | 1 | — | 0090-elements-2.js |
| asRead | 3849 | 1 | — | 0090-elements-2.js |
| treeProblem | 3857 | 28 | — | 0090-elements-2.js |
| isOpen | 3886 | 1 | — | 0090-elements-2.js |
| updateMathView | 3890 | 32 | — | 0090-elements-2.js |
| sameAsNotation | 3923 | 9 | — | 0090-elements-2.js |
| mathMarks | 3935 | 9 | — | 0090-elements-2.js |
| naturalSource | 3950 | 8 | — | 0090-elements-2.js |
| revealAt | 3958 | 10 | — | 0090-elements-2.js |
| revealIn | 3969 | 5 | — | 0090-elements-2.js |
| inputNotes | 4020 | 72 | — | 0090-elements-2.js |
| withNotes | 4094 | 10 | — | 0090-elements-2.js |
| previewFor | 4106 | 24 | — | 0090-elements-2.js |
| previewAnswer | 4131 | 9 | — | 0090-elements-2.js |
| previewRefs | 4143 | 9 | — | 0090-elements-2.js |
| stopPreview | 4154 | 1 | previewAgain | 0090-elements-2.js |
| runPreview | 4155 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 4194 | 17 | — | 0090-elements-2.js |
| resultOf | 4213 | 1 | — | 0090-elements-2.js |
| shownText | 4214 | 6 | — | 0090-elements-2.js |
| displayResult | 4220 | 7 | — | 0090-elements-2.js |
| typedAgain | 4231 | 5 | — | 0090-elements-2.js |
| copyResultText | 4236 | 5 | — | 0090-elements-2.js |
| latexOf | 4244 | 31 | — | 0090-elements-2.js |
| unitsTeX | 4278 | 20 | — | 0090-elements-2.js |
| ungroupText | 4300 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 4306 | 4 | — | 0090-elements-2.js |
| resultText | 4310 | 4 | — | 0090-elements-2.js |
| splitMatrices | 4321 | 40 | — | 0090-elements-2.js |
| supText | 4374 | 1 | — | 0090-elements-2.js |
| topApprox | 4376 | 13 | — | 0090-elements-2.js |
| answerWords | 4392 | 6 | — | 0090-elements-2.js |
| LIST_SEP | 4400 | 1 | — | 0090-elements-2.js |
| solved | 4401 | 1 | — | 0090-elements-2.js |
| resultLines | 4410 | 7 | — | 0090-elements-2.js |
| hasUnits | 4418 | 1 | — | 0090-elements-2.js |
| noEndZeros | 4426 | 7 | — | 0090-elements-2.js |
| numberNodes | 4436 | 41 | — | 0090-elements-2.js |
| plainInto | 4478 | 14 | — | 0090-elements-2.js |
| groupText | 4498 | 14 | — | 0090-elements-2.js |
| mathWords | 4516 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 4580 | 8 | — | 0090-elements-2.js |
| mjRedraw | 4611 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 4648 | 13 | — | 0090-elements-2.js |
| showResult | 4662 | 9 | — | 0090-elements-2.js |
| nearFit | 4671 | 12 | — | 0090-elements-2.js |
| showOnly | 4683 | 20 | — | 0090-elements-2.js |
| showReply | 4703 | 1 | — | 0090-elements-2.js |
| fitLines | 4706 | 37 | — | 0090-elements-2.js |
| isMathWord | 4746 | 1 | — | 0090-elements-2.js |
| mathResult | 4749 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4964 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4965 | 6 | — | 0090-elements-2.js |
| argName | 5051 | 8 | — | 0090-elements-2.js |
| argNames | 5059 | 1 | — | 0090-elements-2.js |
| kindText | 5060 | 7 | — | 0090-elements-2.js |
| localMessage | 5069 | 16 | — | 0090-elements-2.js |
| sayable | 5093 | 1 | — | 0090-elements-2.js |
| POLE | 5094 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 5095 | 1 | — | 0090-elements-2.js |
| typedCall | 5097 | 4 | — | 0090-elements-2.js |
| TOO_LARGE | 5101 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 5112 | 1 | — | 0100-giac-1.js |
| casKind | 5116 | 4 | — | 0100-giac-1.js |
| lateReply | 5120 | 1 | — | 0100-giac-1.js |
| casUnsolved | 5122 | 10 | — | 0100-giac-1.js |
| typedDecimal | 5135 | 1 | — | 0100-giac-1.js |
| casApproxOnly | 5136 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 5146 | 7 | — | 0100-giac-1.js |
| casHint | 5154 | 13 | — | 0100-giac-1.js |
| casLoad | 5170 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 5174 | 9 | — | 0100-giac-1.js |
| casFailText | 5185 | 1 | — | 0100-giac-1.js |
| casPlain | 5192 | 1 | — | 0100-giac-1.js |
| casShownPlain | 5193 | 1 | — | 0100-giac-1.js |
| casPlainReply | 5198 | 6 | — | 0100-giac-1.js |
| casChecks | 5207 | 1 | — | 0100-giac-1.js |
| casSame | 5208 | 1 | — | 0100-giac-1.js |
| casClose | 5208 | 1 | — | 0100-giac-1.js |
| casBoolNum | 5209 | 1 | — | 0100-giac-1.js |
| casCheck | 5209 | 1 | — | 0100-giac-1.js |
| casPoleFail | 5216 | 26 | — | 0100-giac-1.js |
| casSidesFail | 5246 | 21 | — | 0100-giac-1.js |
| casAngled | 5272 | 1 | — | 0100-giac-1.js |
| giacPairExact | 5278 | 16 | — | 0100-giac-1.js |
| casSigned | 5297 | 9 | — | 0100-giac-1.js |
| casTry | 5307 | 142 | casUsed | 0100-giac-1.js |
| withGiac | 5455 | 21 | — | 0100-giac-1.js |
| undoneMessage | 5478 | 65 | — | 0100-giac-1.js |
| whyNone | 5544 | 6 | — | 0100-giac-1.js |
| topArgs | 5551 | 10 | — | 0100-giac-1.js |
| orderNote | 5563 | 3 | — | 0100-giac-1.js |
| INFINITE_SUM | 5566 | 1 | — | 0100-giac-1.js |
| engineForm | 5567 | 1 | — | 0100-giac-1.js |
| exactAgain | 5578 | 11 | — | 0100-giac-1.js |
| fixIntegral | 5589 | 32 | — | 0100-giac-1.js |
| QUANTITY | 5627 | 15 | — | 0100-giac-1.js |
| quantityName | 5642 | 1 | — | 0100-giac-1.js |
| dimText | 5644 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5656 | 4 | — | 0100-giac-1.js |
| unitsNamed | 5666 | 11 | — | 0100-giac-1.js |
| targetOf | 5678 | 19 | — | 0100-giac-1.js |
| dimSum | 5698 | 1 | — | 0100-giac-1.js |
| powersOf | 5699 | 1 | — | 0100-giac-1.js |
| sourceOf | 5701 | 17 | — | 0100-giac-1.js |
| KIND_NAME | 5720 | 1 | — | 0100-giac-1.js |
| oneOfKinds | 5721 | 1 | — | 0100-giac-1.js |
| otherKind | 5722 | 1 | — | 0100-giac-1.js |
| nearKind | 5725 | 2 | — | 0100-giac-1.js |
| showUnitLine | 5783 | 25 | — | 0100-giac-1.js |
| showPreview | 5816 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5828 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5829 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5830 | 39 | — | 0100-giac-1.js |
| inchHint | 5872 | 10 | — | 0100-giac-1.js |
| zeroPowIn | 5886 | 1 | — | 0100-giac-1.js |
| symbolNote | 5889 | 21 | — | 0100-giac-1.js |
| inNote | 5911 | 4 | — | 0100-giac-1.js |
| inchNote | 5915 | 10 | — | 0100-giac-1.js |
| cutMessage | 5926 | 6 | — | 0100-giac-1.js |
| STARTING | 5933 | 1 | — | 0100-giac-1.js |
| fieldEnd | 5948 | 1 | — | 0100-giac-1.js |
| fieldStep | 5949 | 1 | — | 0100-giac-1.js |
| later | 5950 | 1 | — | 0100-giac-1.js |
| waits | 5951 | 1 | — | 0100-giac-1.js |
| commit | 5972 | 17 | committing, stopping | 0100-giac-1.js |
| sayNote | 5991 | 5 | — | 0100-giac-1.js |
| unanswered | 5998 | 7 | — | 0100-giac-1.js |
| exactCame | 6008 | 3 | — | 0100-giac-1.js |
| commitWork | 6011 | 270 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 6296 | 1 | — | 0100-giac-1.js |
| keptStale | 6297 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 6301 | 1 | — | 0100-giac-1.js |
| flashRecorded | 6305 | 8 | flashTimer | 0100-giac-1.js |
| keptShow | 6316 | 11 | — | 0100-giac-1.js |
| keepLine | 6327 | 37 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 6368 | 20 | — | 0100-giac-1.js |
| releaseKept | 6390 | 31 | kept | 0100-giac-1.js |
| keptRoom | 6422 | 1 | — | 0100-giac-1.js |
| keptCut | 6429 | 50 | — | 0100-giac-1.js |
| keptStillNewest | 6480 | 5 | — | 0100-giac-1.js |
| refreshDefined | 6505 | 15 | defCount | 0100-giac-1.js |
| saveArgs | 6538 | 16 | — | 0100-giac-1.js |
| definitionKept | 6556 | 23 | — | 0100-giac-1.js |
| definitionMade | 6579 | 11 | — | 0100-giac-1.js |
| setInput | 6590 | 12 | — | 0100-giac-1.js |
| hasAns | 6608 | 1 | — | 0110-giac-2.js |
| ansResolved | 6609 | 14 | — | 0110-giac-2.js |
| nativeFailed | 6630 | 7 | — | 0110-giac-2.js |
| announce | 6662 | 7 | — | 0110-giac-2.js |
| formBoxes | 6695 | 1 | — | 0110-giac-2.js |
| cfRow | 6697 | 1 | — | 0110-giac-2.js |
| cfCol | 6698 | 1 | — | 0110-giac-2.js |
| cfOp | 6699 | 1 | — | 0110-giac-2.js |
| cfBig | 6700 | 1 | — | 0110-giac-2.js |
| cfT | 6701 | 1 | — | 0110-giac-2.js |
| cfLbl | 6702 | 1 | — | 0110-giac-2.js |
| textWidth | 6802 | 1 | — | 0110-giac-2.js |
| cfTeX | 6804 | 1 | — | 0110-giac-2.js |
| renderTeX | 6805 | 4 | — | 0110-giac-2.js |
| scanBox | 6813 | 11 | — | 0110-giac-2.js |
| boxText | 6825 | 5 | — | 0110-giac-2.js |
| asUnknown | 6833 | 5 | — | 0110-giac-2.js |
| formUnknown | 6841 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 6843 | 9 | — | 0110-giac-2.js |
| formVar | 6853 | 5 | — | 0110-giac-2.js |
| formValue | 6858 | 10 | — | 0110-giac-2.js |
| eqNames | 6869 | 4 | — | 0110-giac-2.js |
| countEq | 6873 | 1 | — | 0110-giac-2.js |
| formProblems | 6875 | 36 | — | 0110-giac-2.js |
| formMissing | 6912 | 9 | — | 0110-giac-2.js |
| openForm | 6922 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 7045 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 7107 | 24 | — | 0110-giac-2.js |
| matrixLayout | 7131 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 7181 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 7185 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 7220 | 7 | — | 0110-giac-2.js |
| showCellPos | 7227 | 5 | — | 0110-giac-2.js |
| matrixExpr | 7232 | 27 | — | 0110-giac-2.js |
| equationsLayout | 7261 | 10 | — | 0110-giac-2.js |
| saveEqCells | 7271 | 1 | — | 0110-giac-2.js |
| buildEquations | 7272 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 7306 | 2 | — | 0110-giac-2.js |
| removeEquation | 7308 | 10 | — | 0110-giac-2.js |
| eqVarNames | 7319 | 6 | — | 0110-giac-2.js |
| eqSide | 7326 | 5 | — | 0110-giac-2.js |
| solveExpr | 7331 | 13 | — | 0110-giac-2.js |
| matrixProblem | 7345 | 4 | — | 0110-giac-2.js |
| closeForm | 7349 | 11 | editTarget | 0110-giac-2.js |
| formNext | 7361 | 4 | — | 0110-giac-2.js |
| focusBox | 7368 | 8 | editTarget | 0110-giac-2.js |
| formMove | 7377 | 11 | — | 0110-giac-2.js |
| formEnter | 7391 | 17 | — | 0110-giac-2.js |
| formChanged | 7408 | 68 | — | 0110-giac-2.js |
| revealResult | 7480 | 14 | — | 0110-giac-2.js |
| formInsert | 7495 | 17 | — | 0110-giac-2.js |
| formCalculate | 7512 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 7545 | 8 | — | 0110-giac-2.js |
| formRestore | 7553 | 8 | — | 0110-giac-2.js |
| formRemember | 7562 | 19 | — | 0110-giac-2.js |
| keepDraft | 7584 | 5 | — | 0110-giac-2.js |
| updateFormBar | 7589 | 5 | — | 0110-giac-2.js |
| formStep | 7595 | 14 | — | 0110-giac-2.js |
| formClear | 7609 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 7620 | 23 | — | 0110-giac-2.js |
| matrixCells | 7644 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 7654 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 7667 | 8 | — | 0110-giac-2.js |
| tableIn | 7684 | 18 | — | 0110-giac-2.js |
| splitRow | 7702 | 1 | — | 0110-giac-2.js |
| pasteValue | 7718 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 7726 | 10 | — | 0110-giac-2.js |
| pastedValues | 7737 | 7 | — | 0110-giac-2.js |
| pastedCells | 7745 | 8 | — | 0110-giac-2.js |
| pasteText | 7755 | 6 | — | 0110-giac-2.js |
| clipApi | 7764 | 1 | — | 0110-giac-2.js |
| clipShow | 7767 | 4 | — | 0110-giac-2.js |
| clipLook | 7771 | 8 | — | 0110-giac-2.js |
| clipPaste | 7779 | 11 | — | 0110-giac-2.js |
| pasteChoice | 7792 | 62 | — | 0110-giac-2.js |
| pastedExpr | 7861 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 7870 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7899 | 27 | — | 0110-giac-2.js |
| parseBlock | 7927 | 14 | — | 0110-giac-2.js |
| matrixPaste | 7941 | 21 | — | 0110-giac-2.js |
| formPaste | 7962 | 28 | — | 0110-giac-2.js |
| splitTop | 7992 | 11 | — | 0110-giac-2.js |
| formFromExpr | 8003 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 8046 | 9 | — | 0110-giac-2.js |
| hasX | 8061 | 1 | — | 0110-giac-2.js |
| r6 | 8062 | 1 | — | 0110-giac-2.js |
| eqVars | 8063 | 4 | — | 0110-giac-2.js |
| formGraphable | 8067 | 19 | — | 0110-giac-2.js |
| resultNumbers | 8087 | 12 | — | 0110-giac-2.js |
| around | 8099 | 1 | — | 0110-giac-2.js |
| pairText | 8101 | 1 | — | 0110-giac-2.js |
| formGraph | 8102 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 8186 | 11 | — | 0120-giac-3.js |
| plotSystem | 8198 | 15 | — | 0120-giac-3.js |
| matrixRows | 8224 | 15 | — | 0120-giac-3.js |
| graphRoute | 8239 | 39 | — | 0120-giac-3.js |
| graphOf | 8278 | 23 | — | 0120-giac-3.js |
| graphLabel | 8302 | 2 | — | 0120-giac-3.js |
| plottable | 8309 | 3 | — | 0120-giac-3.js |
| updateNextBox | 8318 | 1 | — | 0120-giac-3.js |
| beforeClose | 8320 | 4 | — | 0120-giac-3.js |
| selectBox | 8326 | 17 | — | 0120-giac-3.js |
| firstPart | 8345 | 1 | — | 0120-giac-3.js |
| referenceParts | 8359 | 1 | — | 0120-giac-3.js |
| referenceText | 8360 | 1 | — | 0120-giac-3.js |
| replaceRefs | 8361 | 1 | — | 0120-giac-3.js |
| lineRefs | 8363 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 8364 | 20 | — | 0120-giac-3.js |
| bareOfRefs | 8391 | 1 | — | 0120-giac-3.js |
| resolveRefs | 8413 | 1 | — | 0120-giac-3.js |
| asValue | 8416 | 1 | — | 0120-giac-3.js |
| refsPut | 8418 | 23 | — | 0120-giac-3.js |
| putAns | 8447 | 8 | — | 0120-giac-3.js |
| ansPutIn | 8458 | 1 | — | 0120-giac-3.js |
| isOwnName | 8469 | 1 | — | 0120-giac-3.js |
| ansApart | 8470 | 1 | — | 0120-giac-3.js |
| ansFixed | 8471 | 12 | — | 0120-giac-3.js |
| ansNot | 8483 | 4 | — | 0120-giac-3.js |
| expandHistRefs | 8497 | 1 | — | 0120-giac-3.js |
| hasConstant | 8530 | 4 | — | 0120-giac-3.js |
| rowValue | 8535 | 9 | — | 0120-giac-3.js |
| wrapValue | 8549 | 1 | — | 0120-giac-3.js |
| shownRoundNote | 8552 | 7 | — | 0120-giac-3.js |
| roundHowText | 8560 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 8566 | 1 | — | 0120-giac-3.js |
| approxDecimal | 8572 | 1 | — | 0120-giac-3.js |
| sureZeros | 8577 | 6 | — | 0120-giac-3.js |
| endsOf | 8584 | 4 | — | 0120-giac-3.js |
| endsOfEach | 8588 | 1 | — | 0120-giac-3.js |
| farFrom | 8590 | 8 | — | 0120-giac-3.js |
| halfUlp | 8599 | 1 | — | 0120-giac-3.js |
| keptValue | 8607 | 11 | — | 0120-giac-3.js |
| applyUnc | 8620 | 1 | — | 0120-giac-3.js |
| settlePM | 8625 | 1 | — | 0120-giac-3.js |
| settleUnc | 8630 | 24 | — | 0120-giac-3.js |
| pmRight | 8671 | 1 | — | 0120-giac-3.js |
| lossKind | 8672 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 8687 | 1 | — | 0120-giac-3.js |
| lossFound | 8691 | 18 | — | 0120-giac-3.js |
| settleLoss | 8711 | 35 | — | 0120-giac-3.js |
| lossPreview | 8748 | 6 | — | 0120-giac-3.js |
| decParts | 8756 | 1 | — | 0120-giac-3.js |
| sigDigits | 8758 | 1 | — | 0120-giac-3.js |
| roundSig | 8760 | 1 | — | 0120-giac-3.js |
| decAgree | 8762 | 1 | — | 0120-giac-3.js |
| curPrecision | 8764 | 1 | — | 0120-giac-3.js |
| ansPrecision | 8768 | 1 | — | 0120-giac-3.js |
| ansBack | 8784 | 9 | ansLater | 0120-giac-3.js |
| isSure | 8801 | 1 | — | 0120-giac-3.js |
| bigGet | 8807 | 1 | — | 0120-giac-3.js |
| forgetWorked | 8810 | 1 | — | 0120-giac-3.js |
| bigTried | 8811 | 1 | — | 0120-giac-3.js |
| hpGet | 8812 | 1 | — | 0120-giac-3.js |
| selUnc | 8816 | 5 | — | 0120-giac-3.js |
| lineUsable | 8822 | 1 | — | 0120-giac-3.js |
| refApprox | 8824 | 7 | — | 0120-giac-3.js |
| refineRefs | 8835 | 36 | — | 0120-giac-3.js |
| askExact | 8881 | 8 | — | 0120-giac-3.js |
| askValue | 8889 | 14 | — | 0120-giac-3.js |
| sameAsShown | 8905 | 23 | — | 0120-giac-3.js |
| knowSure | 8930 | 26 | — | 0120-giac-3.js |
| sureRefs | 8957 | 6 | — | 0120-giac-3.js |
| lineAgain | 8968 | 1 | — | 0120-giac-3.js |
| ungrouped | 8969 | 1 | — | 0120-giac-3.js |
| bigExact | 8970 | 28 | — | 0120-giac-3.js |
| endsWithValue | 9011 | 11 | — | 0120-giac-3.js |
| startsWithValue | 9023 | 6 | — | 0120-giac-3.js |
| isFunctionName | 9029 | 4 | — | 0120-giac-3.js |
| insertResult | 9034 | 37 | tapRef | 0120-giac-3.js |
| addTapMark | 9073 | 9 | — | 0120-giac-3.js |
| dropTapMark | 9082 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 9084 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 9090 | 1 | — | 0120-giac-3.js |
| paintTapMark | 9091 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 9099 | 1 | — | 0120-giac-3.js |
| renderHistory | 9107 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 9146 | 6 | — | 0120-giac-3.js |
| drawOlder | 9152 | 17 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 9170 | 1 | — | 0120-giac-3.js |
| prettyExpr | 9174 | 12 | — | 0120-giac-3.js |
| historyItem | 9187 | 61 | — | 0120-giac-3.js |
| fitResultBox | 9250 | 21 | — | 0120-giac-3.js |
| fitMatrices | 9276 | 16 | — | 0120-giac-3.js |
| oneItems | 9299 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 9300 | 1 | — | 0120-giac-3.js |
| oneLineMay | 9301 | 11 | — | 0120-giac-3.js |
| oneLines | 9312 | 14 | — | 0120-giac-3.js |
| edgeFade | 9328 | 6 | — | 0120-giac-3.js |
| fadeSel | 9338 | 1 | — | 0120-giac-3.js |
| fadesIn | 9339 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 9352 | 9 | — | 0120-giac-3.js |
| bindLongPress | 9365 | 27 | — | 0120-giac-3.js |
| placeNumbers | 9396 | 46 | numQ | 0120-giac-3.js |
| lineFsMax | 9448 | 1 | — | 0120-giac-3.js |
| lineFsApply | 9449 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 9457 | 34 | sheetResolve | 0120-giac-3.js |
| menuName | 9492 | 1 | — | 0120-giac-3.js |
| historyMenu | 9493 | 93 | — | 0120-giac-3.js |
| functionOfX | 9588 | 8 | — | 0120-giac-3.js |
| outerParens | 9597 | 5 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 9612 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 9671 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 9681 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 9693 | 15 | — | 0130-next-steps-and-details-1.js |
| runStep | 9708 | 5 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 9713 | 12 | — | 0130-next-steps-and-details-1.js |
| formSays | 9726 | 1 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 9728 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 9741 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 9744 | 14 | — | 0130-next-steps-and-details-1.js |
| vtDec | 9765 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 9771 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 9772 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 9779 | 26 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 9809 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 9810 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 9814 | 18 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 9832 | 109 | — | 0130-next-steps-and-details-1.js |
| detailRows | 9950 | 41 | — | 0130-next-steps-and-details-1.js |
| openWhole | 9998 | 191 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 10189 | 61 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 10251 | 34 | — | 0130-next-steps-and-details-1.js |
| unitRows | 10286 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 10307 | 7 | — | 0130-next-steps-and-details-1.js |
| stepRaw | 11421 | 13 | — | 0140-next-steps-and-details-2.js |
| stepFits | 11435 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 11438 | 1 | — | 0140-next-steps-and-details-2.js |
| stepCommand | 11444 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 11445 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 11462 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 11466 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 11467 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 11479 | 8 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 11489 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 11551 | 38 | — | 0140-next-steps-and-details-2.js |
| openSteps | 11591 | 132 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 11724 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 11766 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 11773 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 11774 | 8 | — | 0150-a-line-of-the.js |
| angleIn | 11786 | 1 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 11787 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 11788 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 11789 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 11795 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 11821 | 1 | — | 0150-a-line-of-the.js |
| toolLinePassed | 11835 | 7 | — | 0150-a-line-of-the.js |
| addToolLine | 11842 | 16 | histPinned | 0150-a-line-of-the.js |
| syncLiveRow | 11858 | 62 | — | 0150-a-line-of-the.js |
| liveCell | 11927 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 11969 | 7 | — | 0150-a-line-of-the.js |
| caretX | 11978 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 11987 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 11996 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 12006 | 14 | — | 0150-a-line-of-the.js |
| caretKept | 12022 | 7 | — | 0150-a-line-of-the.js |
| caretDown | 12030 | 5 | — | 0150-a-line-of-the.js |
| revealCaret | 12036 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 12052 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 12057 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 12069 | 1 | — | 0150-a-line-of-the.js |
| escRe | 12070 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 12072 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 12075 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 12081 | 9 | — | 0150-a-line-of-the.js |
| mayHide | 12094 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 12095 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 12097 | 6 | — | 0150-a-line-of-the.js |
| noAnsYet | 12104 | 4 | — | 0150-a-line-of-the.js |
| ansGone | 12125 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 12136 | 1 | — | 0150-a-line-of-the.js |
| editRefs | 12147 | 17 | — | 0150-a-line-of-the.js |
| ownAns | 12168 | 9 | — | 0150-a-line-of-the.js |
| heldFor | 12178 | 6 | — | 0150-a-line-of-the.js |
| memValue | 12188 | 6 | — | 0150-a-line-of-the.js |
| memPut | 12195 | 1 | — | 0150-a-line-of-the.js |
| snapEntry | 12203 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 12204 | 1 | — | 0150-a-line-of-the.js |
| usedBelow | 12253 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 12257 | 10 | — | 0150-a-line-of-the.js |
| recalcNamed | 12267 | 44 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 12316 | 14 | — | 0150-a-line-of-the.js |
| defAbove | 12334 | 1 | — | 0150-a-line-of-the.js |
| usedNames | 12335 | 1 | — | 0150-a-line-of-the.js |
| namesOf | 12336 | 1 | — | 0150-a-line-of-the.js |
| isFunction | 12337 | 1 | — | 0150-a-line-of-the.js |
| usedInDef | 12340 | 4 | — | 0150-a-line-of-the.js |
| namesAt | 12345 | 6 | — | 0150-a-line-of-the.js |
| namesPast | 12352 | 1 | — | 0150-a-line-of-the.js |
| giveLine | 12355 | 13 | — | 0150-a-line-of-the.js |
| giveNames | 12368 | 1 | — | 0150-a-line-of-the.js |
| namesBack | 12370 | 7 | — | 0150-a-line-of-the.js |
| editDependents | 12381 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 12389 | 25 | — | 0150-a-line-of-the.js |
| isAnsNow | 12417 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 12419 | 14 | — | 0150-a-line-of-the.js |
| redrawEntries | 12433 | 12 | — | 0150-a-line-of-the.js |
| revealHistLine | 12449 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 12483 | 11 | — | 0150-a-line-of-the.js |
| madeOf | 12497 | 6 | — | 0150-a-line-of-the.js |
| oneNumber | 12504 | 1 | — | 0150-a-line-of-the.js |
| readingNote | 12505 | 7 | — | 0150-a-line-of-the.js |
| heldHistEdit | 12517 | 5 | — | 0150-a-line-of-the.js |
| applyHistEdit | 12522 | 161 | histEdit | 0150-a-line-of-the.js |
| tapButton | 12684 | 6 | — | 0150-a-line-of-the.js |
| sheet | 12694 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 12712 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 12721 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 12742 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 12748 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 12769 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 12775 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 12785 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 12800 | 25 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 12833 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 12838 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 12877 | 15 | undoText | 0150-a-line-of-the.js |
| sheetName | 12907 | 4 | — | 0150-a-line-of-the.js |
| layers | 12911 | 17 | — | 0150-a-line-of-the.js |
| panel | 12930 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 12975 | 72 | — | 0150-a-line-of-the.js |
| fitTitle | 13050 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 13081 | 13 | — | 0150-a-line-of-the.js |
| recalcWithDigits | 13098 | 50 | — | 0150-a-line-of-the.js |
| openRates | 13149 | 27 | ratesTime | 0150-a-line-of-the.js |
| promptSheet | 13179 | 20 | sheetResolve | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 13206 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 13211 | 14 | — | 0160-examples.js |
| runStarter | 13225 | 6 | nextOpts | 0160-examples.js |
| inRadians | 13235 | 1 | — | 0160-examples.js |
| useExample | 13377 | 4 | — | 0160-examples.js |
| openExamples | 13381 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 13417 | 8 | — | 0170-catalogs.js |
| readCatalog | 13432 | 33 | — | 0170-catalogs.js |
| addPrefixed | 13498 | 8 | — | 0170-catalogs.js |
| addCurrencies | 13506 | 7 | — | 0170-catalogs.js |
| catName | 13554 | 1 | — | 0170-catalogs.js |
| openCatalog | 13724 | 67 | — | 0170-catalogs.js |
| localName | 13796 | 8 | — | 0170-catalogs.js |
| catalogRow | 13804 | 39 | — | 0170-catalogs.js |
| syntaxArgs | 13844 | 6 | — | 0170-catalogs.js |
| argSep | 13852 | 1 | — | 0170-catalogs.js |
| syntaxText | 13853 | 9 | — | 0170-catalogs.js |
| functionTemplate | 13864 | 4 | — | 0170-catalogs.js |
| useItem | 13868 | 5 | — | 0170-catalogs.js |
| unitText | 13911 | 5 | — | 0170-catalogs.js |
| loadSugData | 13916 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 13923 | 26 | sugData | 0170-catalogs.js |
| sugContext | 13951 | 16 | — | 0170-catalogs.js |
| lookupUnit | 13967 | 15 | — | 0170-catalogs.js |
| unitsIn | 13984 | 14 | — | 0170-catalogs.js |
| unitNote | 13998 | 1 | — | 0170-catalogs.js |
| conversionChips | 14038 | 13 | — | 0170-catalogs.js |
| nameChips | 14053 | 40 | — | 0170-catalogs.js |
| unitCategory | 14094 | 4 | — | 0170-catalogs.js |
| showSuggest | 14098 | 11 | — | 0170-catalogs.js |
| applySuggest | 14110 | 22 | — | 0170-catalogs.js |
| ARG_WORDS | 14137 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 14179 | 62 | — | 0170-catalogs.js |
| argContext | 14247 | 18 | — | 0170-catalogs.js |
| updateArgHint | 14265 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 14302 | 16 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 14334 | 1 | — | 0180-plot.js |
| topParts | 14336 | 12 | — | 0180-plot.js |
| topEquals | 14349 | 9 | — | 0180-plot.js |
| polarText | 14359 | 1 | — | 0180-plot.js |
| lineItems | 14361 | 28 | — | 0180-plot.js |
| equal2dKey | 14393 | 1 | — | 0180-plot.js |
| equal2dFor | 14394 | 9 | — | 0180-plot.js |
| plotItems | 14403 | 7 | — | 0180-plot.js |
| itemDefines | 14413 | 1 | — | 0180-plot.js |
| boxKind | 14428 | 1 | — | 0180-plot.js |
| tRange | 14430 | 1 | — | 0180-plot.js |
| sampleCurve | 14432 | 28 | — | 0180-plot.js |
| marchCells | 14462 | 48 | — | 0180-plot.js |
| gridAxis | 14510 | 1 | — | 0180-plot.js |
| computeImplicit | 14512 | 50 | — | 0180-plot.js |
| implicitWindow | 14563 | 8 | — | 0180-plot.js |
| shownExpr | 14574 | 1 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 14586 | 1 | — | 0190-sliders.js |
| fkLetters | 14589 | 4 | — | 0190-sliders.js |
| sliderLetters | 14593 | 10 | — | 0190-sliders.js |
| withSliders | 14604 | 4 | — | 0190-sliders.js |
| sliderOf | 14611 | 9 | — | 0190-sliders.js |
| sliderSet | 14620 | 5 | — | 0190-sliders.js |
| sliderValues | 14625 | 5 | — | 0190-sliders.js |
| sliderShown | 14630 | 1 | — | 0190-sliders.js |
| sliderBox | 14633 | 127 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 14761 | 22 | — | 0190-sliders.js |
| sliderGif | 14785 | 39 | — | 0190-sliders.js |
| frameWithBand | 14825 | 12 | — | 0190-sliders.js |
| closedCurve | 14839 | 6 | — | 0190-sliders.js |
| selfCrossings | 14851 | 35 | — | 0190-sliders.js |
| crossesItself | 14886 | 40 | — | 0190-sliders.js |
| polarCover | 14935 | 42 | — | 0190-sliders.js |
| overlapShare | 14977 | 38 | — | 0190-sliders.js |
| polarAreaParts | 15017 | 31 | — | 0190-sliders.js |
| curvesBoxOf | 15048 | 1 | — | 0190-sliders.js |
| curveValue | 15049 | 21 | — | 0190-sliders.js |
| curveToolsChanged | 15070 | 23 | — | 0190-sliders.js |
| computeCurves | 15093 | 12 | — | 0190-sliders.js |
| curvesBox | 15106 | 8 | — | 0190-sliders.js |
| drawCurves | 15114 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 15134 | 10 | — | 0190-sliders.js |
| openPlot | 15144 | 213 | — | 0190-sliders.js |
| openPlotWith | 15365 | 30 | — | 0190-sliders.js |
| askEngine | 15400 | 4 | — | 0190-sliders.js |
| askNumber | 15409 | 4 | — | 0190-sliders.js |
| askText | 15415 | 1 | — | 0190-sliders.js |
| withoutC | 15419 | 8 | — | 0190-sliders.js |
| applyPending | 15428 | 45 | — | 0190-sliders.js |
| compute | 15473 | 98 | — | 0190-sliders.js |
| autoView | 15571 | 50 | — | 0190-sliders.js |
| ctlRoom | 15622 | 4 | — | 0190-sliders.js |
| withoutRoom | 15627 | 5 | — | 0190-sliders.js |
| gifRoom | 15633 | 5 | — | 0190-sliders.js |
| niceStep | 15638 | 6 | — | 0190-sliders.js |
| fmt | 15645 | 7 | — | 0190-sliders.js |
| gridValues | 15654 | 8 | — | 0190-sliders.js |
| viewOk | 15663 | 4 | — | 0190-sliders.js |
| draw | 15667 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 15778 | 27 | — | 0190-sliders.js |
| shortValue | 15807 | 10 | — | 0190-sliders.js |
| zoom | 15817 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 15848 | 134 | — | 0190-sliders.js |
| showPoint | 15982 | 22 | — | 0190-sliders.js |
| setItems | 16005 | 29 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 16037 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 16085 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 16086 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 16091 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 16110 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 16114 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 16115 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 16130 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 16159 | 10 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 16173 | 21 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 16198 | 52 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 16260 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 16265 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 16266 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 16268 | 1 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 16272 | 10 | — | 0210-integrals-for-lengths-areas.js |
| arcText | 16284 | 13 | — | 0210-integrals-for-lengths-areas.js |
| symText | 16298 | 5 | — | 0210-integrals-for-lengths-areas.js |
| surfaceText | 16304 | 4 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 16313 | 24 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 16339 | 11 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 16357 | 22 | — | 0210-integrals-for-lengths-areas.js |
| halved | 16381 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 16393 | 8 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 16402 | 1 | — | 0210-integrals-for-lengths-areas.js |
| nothing | 16405 | 1 | — | 0210-integrals-for-lengths-areas.js |
| trusted | 16407 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 16415 | 14 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 16435 | 22 | — | 0210-integrals-for-lengths-areas.js |
| simpsonTurn | 16458 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 16466 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 16468 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 16482 | 26 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 16508 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 16510 | 5 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 16516 | 15 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 16538 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 16540 | 7 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 16560 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 16583 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 16589 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 16596 | 19 | — | 0220-only-where-the-functions.js |
| realIntervals | 16618 | 30 | — | 0220-only-where-the-functions.js |
| fineSamples | 16649 | 4 | — | 0220-only-where-the-functions.js |
| endSamples | 16655 | 6 | — | 0220-only-where-the-functions.js |
| breakIn | 16665 | 31 | — | 0220-only-where-the-functions.js |
| breaksOf | 16697 | 19 | — | 0220-only-where-the-functions.js |
| valuesAt | 16717 | 1 | — | 0220-only-where-the-functions.js |
| smoothAt | 16719 | 9 | — | 0220-only-where-the-functions.js |
| cornerIn | 16729 | 16 | — | 0220-only-where-the-functions.js |
| topIn | 16747 | 7 | — | 0220-only-where-the-functions.js |
| partsAt | 16755 | 5 | — | 0220-only-where-the-functions.js |
| zerosTouched | 16762 | 14 | — | 0220-only-where-the-functions.js |
| intersectParts | 16779 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 16791 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 16804 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 16806 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 16811 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 16817 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 16818 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 16820 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 16821 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 16828 | 8 | — | 0220-only-where-the-functions.js |
| curveRange | 16838 | 6 | — | 0220-only-where-the-functions.js |
| curveOwn | 16846 | 51 | — | 0220-only-where-the-functions.js |
| cuspsOf | 16898 | 19 | — | 0220-only-where-the-functions.js |
| arcByValues | 16919 | 4 | — | 0220-only-where-the-functions.js |
| roughly | 16924 | 7 | — | 0220-only-where-the-functions.js |
| integralInPieces | 16932 | 12 | — | 0220-only-where-the-functions.js |
| curveLength | 16947 | 29 | — | 0220-only-where-the-functions.js |
| computeLength | 16979 | 63 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 17048 | 65 | — | 0230-area.js |
| syncAreaBox | 17114 | 8 | — | 0230-area.js |
| setAreaOpen | 17124 | 11 | — | 0230-area.js |
| revToggled | 17137 | 11 | — | 0230-area.js |
| revFailed | 17156 | 6 | — | 0230-area.js |
| revLit | 17162 | 1 | — | 0230-area.js |
| revTo3d | 17163 | 25 | — | 0230-area.js |
| revHint | 17190 | 13 | — | 0230-area.js |
| revReady | 17205 | 7 | — | 0230-area.js |
| buildShapes | 17216 | 27 | — | 0230-area.js |
| buildShapes2d | 17243 | 1 | — | 0230-area.js |
| drawShape2d | 17246 | 11 | — | 0230-area.js |
| areaFunctionsChanged | 17258 | 23 | — | 0230-area.js |
| areaG | 17281 | 1 | — | 0230-area.js |
| areaTyped | 17285 | 1 | — | 0230-area.js |
| areaPairChanged | 17286 | 69 | — | 0230-area.js |
| areaEdgeMoved | 17358 | 16 | — | 0230-area.js |
| findCrossings | 17378 | 44 | — | 0230-area.js |
| crossingsOver | 17425 | 12 | — | 0230-area.js |
| short | 17438 | 1 | — | 0230-area.js |
| splitRoots | 17440 | 8 | — | 0230-area.js |
| computeArea | 17451 | 12 | — | 0230-area.js |
| areaNotDrawn | 17464 | 10 | — | 0230-area.js |
| areaKey | 17475 | 4 | — | 0230-area.js |
| showAreaMode | 17479 | 7 | — | 0230-area.js |
| setAreaMode | 17486 | 11 | — | 0230-area.js |
| revealArea | 17498 | 9 | — | 0230-area.js |
| computeAreaOnly | 17508 | 95 | — | 0230-area.js |
| seriesY | 17605 | 11 | — | 0230-area.js |
| drawArea | 17616 | 88 | — | 0230-area.js |
| fmtK | 17705 | 5 | — | 0230-area.js |
| revState | 17711 | 4 | — | 0230-area.js |
| revUndoable | 17715 | 12 | — | 0230-area.js |
| revRestore | 17727 | 7 | — | 0230-area.js |
| revOpen | 17735 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 17754 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 17755 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 17757 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 17762 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 17774 | 1 | — | 0240-solids-of-revolution.js |
| revInside | 17777 | 11 | — | 0240-solids-of-revolution.js |
| revSolve | 17790 | 11 | — | 0240-solids-of-revolution.js |
| revCuts | 17805 | 48 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 17854 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 17861 | 5 | — | 0240-solids-of-revolution.js |
| poleEndless | 17868 | 8 | — | 0240-solids-of-revolution.js |
| revIntegral | 17879 | 21 | — | 0240-solids-of-revolution.js |
| areaByPieces | 17902 | 20 | — | 0240-solids-of-revolution.js |
| areaAgrees | 17923 | 12 | — | 0240-solids-of-revolution.js |
| revConst | 17937 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 17947 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 17951 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 18006 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 18008 | 145 | — | 0240-solids-of-revolution.js |
| revSymmetric | 18154 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 18181 | 88 | — | 0240-solids-of-revolution.js |
| buildRevolution | 18272 | 143 | — | 0240-solids-of-revolution.js |
| revPappus | 18418 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 18450 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 18463 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 18479 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 18480 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 18482 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 18494 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 18507 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 18514 | 4 | — | 0240-solids-of-revolution.js |
| radText | 18518 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 18529 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 18735 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 18752 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 18918 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 18936 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 18939 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 18963 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 18983 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 18990 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 19015 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 19028 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 19094 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 19207 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 19242 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 19255 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 19285 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 19307 | 1 | — | 0260-volume.js |
| shapeTo3d | 19309 | 7 | — | 0260-volume.js |
| buildVolume3d | 19316 | 146 | — | 0260-volume.js |
| volumeAuto | 19464 | 10 | — | 0260-volume.js |
| volumeAndSurface | 19476 | 7 | — | 0260-volume.js |
| drawSphere | 19485 | 26 | — | 0260-volume.js |
| clearVolume | 19512 | 8 | — | 0260-volume.js |
| setVolumeShade | 19522 | 15 | — | 0260-volume.js |
| solidNow | 19545 | 7 | — | 0260-volume.js |
| showSolidValues | 19552 | 17 | — | 0260-volume.js |
| solidRefresh | 19570 | 4 | — | 0260-volume.js |
| closeVolumeBox | 19575 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 19582 | 30 | — | 0260-volume.js |
| volumeSetup | 19613 | 10 | — | 0260-volume.js |
| realRegion | 19633 | 10 | — | 0260-volume.js |
| findRealRegion | 19643 | 58 | — | 0260-volume.js |
| signChanges | 19702 | 9 | — | 0260-volume.js |
| polar | 19711 | 1 | — | 0260-volume.js |
| regionExpr | 19714 | 6 | — | 0260-volume.js |
| regionNumeric | 19722 | 10 | — | 0260-volume.js |
| regionDigits | 19733 | 1 | — | 0260-volume.js |
| regionExact | 19739 | 1 | — | 0260-volume.js |
| regionIntegral | 19742 | 8 | — | 0260-volume.js |
| aboutValue | 19751 | 1 | — | 0260-volume.js |
| computeVolume | 19754 | 32 | — | 0260-volume.js |
| encOffer | 19789 | 9 | — | 0260-volume.js |
| computeSurface | 19800 | 71 | — | 0260-volume.js |
| encD | 19894 | 1 | — | 0260-volume.js |
| encGrid | 19896 | 5 | — | 0260-volume.js |
| encParts | 19902 | 22 | — | 0260-volume.js |
| encEdge | 19926 | 14 | — | 0260-volume.js |
| nearSimples | 19941 | 12 | — | 0260-volume.js |
| nearSimple | 19953 | 1 | — | 0260-volume.js |
| shiftSq | 19955 | 1 | — | 0260-volume.js |
| encValues | 19957 | 1 | — | 0260-volume.js |
| encRound | 19959 | 39 | — | 0260-volume.js |
| encRect | 20000 | 33 | — | 0260-volume.js |
| encSum | 20035 | 28 | — | 0260-volume.js |
| encNumeric | 20065 | 6 | — | 0260-volume.js |
| encText | 20072 | 12 | — | 0260-volume.js |
| encExpr | 20086 | 13 | — | 0260-volume.js |
| encIntegral | 20101 | 20 | — | 0260-volume.js |
| encRegion | 20124 | 34 | — | 0260-volume.js |
| computeEnclosed | 20159 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 20249 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 20250 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 20263 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 20275 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 20296 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 20298 | 98 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 20398 | 70 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 20471 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 20488 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 20488 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 20490 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 20498 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 20513 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 20521 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 20527 | 33 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 20562 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 20572 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 20584 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 20668 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 20674 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 20683 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 20762 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 20764 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 20773 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 20798 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 20829 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 20895 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 20915 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 20928 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 20939 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 20940 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 20946 | 1 | — | 0280-samples-for-the-graphs.js |
| lifeNum | 21004 | 1 | — | 0280-samples-for-the-graphs.js |
| bigCash | 21005 | 1 | — | 0280-samples-for-the-graphs.js |
| smallCash | 21005 | 1 | — | 0280-samples-for-the-graphs.js |
| saved | 21006 | 1 | — | 0280-samples-for-the-graphs.js |
| monthly | 21007 | 1 | — | 0280-samples-for-the-graphs.js |
| braked | 21008 | 1 | — | 0280-samples-for-the-graphs.js |
| dayHours | 21009 | 1 | — | 0280-samples-for-the-graphs.js |
| graphCards | 21046 | 13 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 21060 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 21061 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 21067 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 21091 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 21100 | 22 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 21135 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 21142 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 21145 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 21152 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 21170 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 21177 | 18 | — | 0290-3d-plot-1.js |
| keptLines | 21205 | 6 | — | 0290-3d-plot-1.js |
| hexRgb | 21211 | 1 | — | 0290-3d-plot-1.js |
| build3d | 21212 | 189 | — | 0290-3d-plot-1.js |
| zRange3d | 21402 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 21415 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 21465 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 21473 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 21489 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 21523 | 16 | — | 0290-3d-plot-1.js |
| realHost | 21541 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 21542 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 21549 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 21555 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 21567 | 5 | — | 0290-3d-plot-1.js |
| openReal | 21572 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 21587 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 21606 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 21627 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 21677 | 10 | — | 0290-3d-plot-1.js |
| labText | 21688 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 21691 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 21692 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 21703 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 21718 | 4 | — | 0290-3d-plot-1.js |
| startFill | 21723 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 21742 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 21757 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 21786 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 21788 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 21790 | 1 | — | 0290-3d-plot-1.js |
| digits | 21792 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 21802 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 21806 | 5 | — | 0290-3d-plot-1.js |
| digRound | 21813 | 29 | — | 0290-3d-plot-1.js |
| digText | 21843 | 8 | — | 0290-3d-plot-1.js |
| digPic | 21852 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 21854 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 21856 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 21860 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 21872 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 21952 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 21961 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 21977 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 21984 | 170 | — | 0290-3d-plot-1.js |
| legend3d | 22157 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 22184 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 22213 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 22234 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 22246 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 22259 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 22272 | 54 | — | 0290-3d-plot-1.js |
| batchOf | 22330 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 22333 | 12 | — | 0290-3d-plot-1.js |
| specRims | 22362 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 22440 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 22471 | 34 | — | 0290-3d-plot-1.js |
| refineMirrored | 22512 | 37 | — | 0290-3d-plot-1.js |
| keepEqual3d | 22557 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 22564 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 22570 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 22579 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 22584 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 22590 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 22591 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 22592 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 22596 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 22597 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 22598 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 22606 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 22658 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 22682 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 22739 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 22769 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 22802 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 22826 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 22833 | 58 | — | 0300-3d-plot-2.js |
| smoothStep | 22892 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 22899 | 177 | — | 0300-3d-plot-2.js |
| matLook | 23110 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 23129 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 23172 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 23175 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 23176 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 23178 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 23182 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 23188 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 23303 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 23352 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 23372 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 23507 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 23520 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 23577 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 23698 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 23863 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 23906 | 196 | EXPT | 0310-3d-plot-3.js |
| startGrow | 24107 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 24128 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 24130 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 24141 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 24160 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 24191 | 1 | — | 0310-3d-plot-3.js |
| pp | 24193 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 24196 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 24203 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 24213 | 5 | — | 0310-3d-plot-3.js |
| earClip | 24220 | 32 | — | 0310-3d-plot-3.js |
| revolve | 24258 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 24298 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 24306 | 5 | — | 0310-3d-plot-3.js |
| extrude | 24313 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 24343 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 24345 | 5 | — | 0310-3d-plot-3.js |
| headPts | 24352 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 24369 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 24383 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 24458 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 24573 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 24643 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 24672 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 24725 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 24750 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 24809 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 24821 | 251 | — | 0310-3d-plot-3.js |
| modelData | 25073 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 25077 | 786 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 25864 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 25877 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 25898 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 25929 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 26149 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 26150 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 26152 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 26161 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 26162 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 26164 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 26167 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 26168 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 26174 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 26185 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 26186 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 26199 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 26232 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 26246 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 26266 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 26289 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 26313 | 17 | — | 0330-shapes-area-length-volume.js |
| carlsonG | 26333 | 16 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 26350 | 4 | — | 0330-shapes-area-length-volume.js |
| geoNumber | 26355 | 4 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 26361 | 12 | — | 0330-shapes-area-length-volume.js |
| ellipsePerimeterNum | 26375 | 1 | — | 0330-shapes-area-length-volume.js |
| thinEllipse | 26376 | 10 | — | 0330-shapes-area-length-volume.js |
| tankTop | 26393 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 26419 | 11 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 26433 | 23 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 26457 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 26470 | 24 | — | 0330-shapes-area-length-volume.js |
| openShapes | 26497 | 534 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 27041 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 27047 | 1 | — | 0340-solid-from-a-profile.js |
| pfRises | 27051 | 1 | — | 0340-solid-from-a-profile.js |
| pfDec | 27052 | 1 | — | 0340-solid-from-a-profile.js |
| pfFrom | 27053 | 5 | — | 0340-solid-from-a-profile.js |
| pfPoints | 27059 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 27078 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 27136 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 27140 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 27146 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 27154 | 13 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 27167 | 202 | — | 0340-solid-from-a-profile.js |
| openStlSheet | 27372 | 50 | sheetResolve | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 27429 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 27432 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 27435 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 27436 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 27437 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 27463 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 27470 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 27482 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 27491 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 27511 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 27534 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 27540 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 27544 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 27563 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 27601 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 27645 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 27679 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 27681 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 27682 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 27688 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 27690 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 27702 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 27715 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 27727 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 27738 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 27757 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 27770 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 27792 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 27799 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 27811 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 27816 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 27861 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 27889 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 27904 | 35 | — | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 27952 | 247 | — | 0370-volume-from-measured-values.js |
| showSphere | 28200 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 28225 | 14 | — | 0380-user-definitions.js |
| noteNames | 28240 | 10 | — | 0380-user-definitions.js |
| saveDefinition | 28259 | 8 | — | 0380-user-definitions.js |
| noArgument | 28268 | 1 | — | 0380-user-definitions.js |
| savedForm | 28270 | 5 | — | 0380-user-definitions.js |
| defineAgain | 28275 | 30 | — | 0380-user-definitions.js |
| renameDef | 28309 | 9 | — | 0380-user-definitions.js |
| keepSaved | 28320 | 5 | — | 0380-user-definitions.js |
| defsNow | 28365 | 4 | — | 0380-user-definitions.js |
| definitionBack | 28371 | 16 | — | 0380-user-definitions.js |
| deletedNotSaved | 28387 | 1 | — | 0380-user-definitions.js |
| openDefs | 28388 | 154 | — | 0380-user-definitions.js |
| updateVarsBtn | 28543 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 28551 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 28570 | 9 | — | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 28598 | 1 | — | 0400-history-search-selection.js |
| foundLines | 28608 | 1 | — | 0400-history-search-selection.js |
| selectFound | 28609 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 28618 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 28629 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 28639 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 28683 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 28704 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 28716 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 28729 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 28742 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 28743 | 28 | — | 0400-history-search-selection.js |
| selKey | 28776 | 1 | — | 0400-history-search-selection.js |
| selJudge | 28777 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 28801 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 28826 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 28834 | 25 | — | 0400-history-search-selection.js |
| valueNumber | 28863 | 6 | — | 0400-history-search-selection.js |
| sameUnit | 28870 | 12 | — | 0400-history-search-selection.js |
| numbersOf | 28884 | 15 | — | 0400-history-search-selection.js |
| selMore | 28899 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 28972 | 5 | — | 0400-history-search-selection.js |
| copySelected | 28977 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 28989 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 28990 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 29006 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 29015 | 24 | — | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 29045 | 12 | — | 0410-memory-keys.js |
| memDecimal | 29059 | 7 | — | 0410-memory-keys.js |
| showMemory | 29066 | 12 | — | 0410-memory-keys.js |
| memOp | 29084 | 19 | memory | 0410-memory-keys.js |
| unitNow | 29104 | 1 | — | 0410-memory-keys.js |
| memRecall | 29113 | 3 | — | 0410-memory-keys.js |
| memAdd | 29118 | 28 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS_231 | 29188 | 15 | — | 0420-what-is-new.js |
| NEWS_23 | 29203 | 17 | — | 0420-what-is-new.js |
| NEWS_221 | 29220 | 5 | — | 0420-what-is-new.js |
| NEWS_22 | 29225 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 29242 | 9 | — | 0420-what-is-new.js |
| newsOlder | 29252 | 5 | — | 0420-what-is-new.js |
| CARDS | 29259 | 7 | — | 0420-what-is-new.js |
| tryTextbook | 29267 | 5 | — | 0420-what-is-new.js |
| closeNews | 29274 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 29275 | 29 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 29319 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 29342 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 29343 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 29346 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 29357 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 29359 | 4 | — | 0430-display-digits-per-screen.js |
| deviceRegion | 29387 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 29393 | 7 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 29401 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 29406 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 29415 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 29465 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 29467 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 29483 | 6 | — | 0430-display-digits-per-screen.js |
| ruleDigits | 29493 | 7 | — | 0430-display-digits-per-screen.js |
| digitsMark | 29503 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| leastWhy | 29511 | 1 | — | 0430-display-digits-per-screen.js |
| fmtDigits | 29513 | 13 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 29534 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 29556 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 29574 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 29583 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 29600 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 29603 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 29609 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 29618 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 29628 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 29639 | 22 | — | 0430-display-digits-per-screen.js |
| roundedResult | 29664 | 4 | — | 0430-display-digits-per-screen.js |
| roundedSigns | 29668 | 5 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 29675 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 29696 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 29697 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 29711 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 29717 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 29723 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 29738 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 29842 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 29849 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 29877 | 4 | — | 0440-everyday-calculations.js |
| readBox | 29883 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 29892 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 29899 | 4 | — | 0440-everyday-calculations.js |
| monthsOf | 29906 | 1 | — | 0440-everyday-calculations.js |
| decOf | 29912 | 3 | — | 0440-everyday-calculations.js |
| decShown | 29917 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 29922 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 29923 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 29924 | 7 | — | 0440-everyday-calculations.js |
| numBox | 29933 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 29938 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 29949 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 29956 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 29980 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 29983 | 12 | — | 0440-everyday-calculations.js |
| notNumber | 29997 | 1 | — | 0440-everyday-calculations.js |
| oddBox | 29998 | 4 | — | 0440-everyday-calculations.js |
| toolSaved | 30007 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 30038 | 1 | — | 0440-everyday-calculations.js |
| taxRates | 30048 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 30053 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 30056 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 30059 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 30063 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 30074 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 30093 | 223 | — | 0440-everyday-calculations.js |
| showTable | 30318 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 30335 | 1 | — | 0440-everyday-calculations.js |
| csvText | 30337 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 30345 | 3 | — | 0440-everyday-calculations.js |
| linesOfCsv | 30349 | 7 | — | 0440-everyday-calculations.js |
| csvKeys | 30356 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 30365 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 30372 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 30379 | 14 | — | 0440-everyday-calculations.js |
| ROUNDING | 30402 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 30403 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 30407 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 30419 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 30433 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 30495 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 30528 | 79 | — | 0440-everyday-calculations.js |
| splitExact | 30615 | 13 | — | 0440-everyday-calculations.js |
| moneyExamples | 30632 | 4 | — | 0440-everyday-calculations.js |
| amountSaid | 30637 | 6 | — | 0440-everyday-calculations.js |
| openSplitTool | 30643 | 33 | — | 0440-everyday-calculations.js |
| fxOf | 30681 | 1 | — | 0440-everyday-calculations.js |
| fxMul | 30683 | 1 | — | 0440-everyday-calculations.js |
| fxPow | 30685 | 1 | — | 0440-everyday-calculations.js |
| fxRoot12 | 30688 | 6 | — | 0440-everyday-calculations.js |
| bigMoney | 30695 | 1 | — | 0440-everyday-calculations.js |
| grown | 30698 | 1 | — | 0440-everyday-calculations.js |
| openLoanTool | 30700 | 77 | — | 0440-everyday-calculations.js |
| yearLabel | 30780 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 30782 | 34 | — | 0440-everyday-calculations.js |
| investLine | 30822 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 30829 | 1 | — | 0445-everyday-calculations-2.js |
| money | 30831 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 30832 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 30834 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 30834 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 30836 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 30838 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 30841 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 30845 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 30845 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 30847 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 30848 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 30849 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 30851 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 30853 | 9 | — | 0445-everyday-calculations-2.js |
| shareCount | 30866 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 30870 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 30871 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 30875 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 30934 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 30944 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 30954 | 92 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 31052 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 31126 | 49 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 31177 | 76 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 31254 | 35 | — | 0445-everyday-calculations-2.js |
| fxRateText | 31298 | 10 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 31308 | 58 | — | 0445-everyday-calculations-2.js |
| eraOf | 31370 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 31377 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 31379 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 31399 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 31400 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 31401 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 31403 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 31406 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 31407 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 31453 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 31468 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 31472 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 31478 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 31484 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| CONV_KINDS | 31531 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 31547 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 31549 | 5 | — | 0460-statistics-1.js |
| statNum | 31555 | 12 | — | 0460-statistics-1.js |
| statNumAll | 31570 | 5 | — | 0460-statistics-1.js |
| statVal | 31579 | 4 | — | 0460-statistics-1.js |
| statPlain | 31591 | 3 | — | 0460-statistics-1.js |
| statTextTo | 31602 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 31614 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 31626 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 31639 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 31646 | 4 | — | 0460-statistics-1.js |
| statMedian | 31656 | 1 | — | 0460-statistics-1.js |
| statSum | 31660 | 5 | — | 0460-statistics-1.js |
| statOne | 31666 | 17 | — | 0460-statistics-1.js |
| allSame | 31686 | 1 | — | 0460-statistics-1.js |
| statLine | 31689 | 17 | — | 0460-statistics-1.js |
| statR2 | 31708 | 10 | — | 0460-statistics-1.js |
| statModels | 31719 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 31836 | 5 | — | 0460-statistics-1.js |
| noteAmount | 31850 | 1 | — | 0460-statistics-1.js |
| notePut | 31851 | 1 | — | 0460-statistics-1.js |
| noteSum | 31852 | 1 | — | 0460-statistics-1.js |
| cellPut | 31855 | 1 | — | 0460-statistics-1.js |
| cellSum | 31856 | 1 | — | 0460-statistics-1.js |
| noteExpand | 31857 | 21 | — | 0460-statistics-1.js |
| slipKey | 31906 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 31908 | 155 | — | 0460-statistics-1.js |
| importDecode | 32080 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 32098 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 32119 | 7 | — | 0460-statistics-1.js |
| importParse | 32127 | 33 | — | 0460-statistics-1.js |
| importFailText | 32160 | 12 | — | 0460-statistics-1.js |
| messageSheet | 32174 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 32189 | 74 | statImport | 0460-statistics-1.js |
| openImportFile | 32265 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 32289 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 32295 | 2 | — | 0460-statistics-1.js |
| noteWord | 32299 | 1 | — | 0460-statistics-1.js |
| noteUses | 32301 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 32315 | 708 | statImport | 0460-statistics-1.js |
| statLgamma | 33028 | 9 | — | 0470-statistics-2.js |
| DISTS | 33038 | 7 | — | 0470-statistics-2.js |
| distCheck | 33047 | 7 | — | 0470-statistics-2.js |
| distPdf | 33055 | 14 | — | 0470-statistics-2.js |
| distMoments | 33090 | 7 | — | 0470-statistics-2.js |
| distRange | 33097 | 8 | — | 0470-statistics-2.js |
| distExpr | 33111 | 14 | — | 0470-statistics-2.js |
| chisqQuantile | 33126 | 12 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 33146 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 33189 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 33217 | 15 | — | 0470-statistics-2.js |
| niceTicks | 33233 | 8 | — | 0470-statistics-2.js |
| tickNum | 33241 | 1 | — | 0470-statistics-2.js |
| binStep | 33245 | 10 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 33256 | 1 | — | 0470-statistics-2.js |
| fitLocked | 33258 | 1 | — | 0470-statistics-2.js |
| statsNow | 33264 | 1 | — | 0470-statistics-2.js |
| statsWith | 33271 | 7 | — | 0470-statistics-2.js |
| statOneDec | 33283 | 20 | — | 0470-statistics-2.js |
| statSqrt | 33306 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 33320 | 750 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| fuelAsk | 34074 | 4 | — | 0470-statistics-2.js |
| fuelQuot | 34080 | 5 | — | 0470-statistics-2.js |
| unitKind | 34098 | 1 | — | 0470-statistics-2.js |
| convUnits | 34101 | 1 | — | 0470-statistics-2.js |
| unitShort | 34103 | 1 | — | 0470-statistics-2.js |
| unitName | 34105 | 1 | — | 0470-statistics-2.js |
| unitMeasures | 34107 | 1 | — | 0470-statistics-2.js |
| unitKindName | 34108 | 1 | — | 0470-statistics-2.js |
| unitGroup | 34110 | 1 | — | 0470-statistics-2.js |
| unitBeside | 34112 | 4 | — | 0470-statistics-2.js |
| plainText | 34122 | 1 | — | 0470-statistics-2.js |
| currencyPlaces | 34124 | 6 | — | 0470-statistics-2.js |
| currencySign | 34131 | 6 | — | 0470-statistics-2.js |
| currencyOtherSigns | 34138 | 5 | — | 0470-statistics-2.js |
| unitFlag | 34144 | 1 | — | 0470-statistics-2.js |
| usualUnits | 34146 | 2 | — | 0470-statistics-2.js |
| lastUnits | 34149 | 1 | — | 0470-statistics-2.js |
| unitParts | 34151 | 13 | — | 0470-statistics-2.js |
| unitWords | 34165 | 1 | — | 0470-statistics-2.js |
| unitFind | 34167 | 21 | — | 0470-statistics-2.js |
| pickUnit | 34189 | 33 | — | 0470-statistics-2.js |
| openConverter | 34224 | 5 | — | 0470-statistics-2.js |
| convertPane | 34236 | 6 | — | 0470-statistics-2.js |
| buildConverter | 34243 | 260 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolMatches | 34707 | 7 | — | 0480-tools-1.js |
| toolTexts | 34719 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 34732 | 1 | — | 0480-tools-1.js |
| loadIT0 | 34741 | 4 | — | 0480-tools-1.js |
| toolMoment | 34750 | 1 | — | 0480-tools-1.js |
| toolCopy | 34751 | 1 | — | 0480-tools-1.js |
| toolKeep | 34752 | 1 | — | 0480-tools-1.js |
| toolMemo | 34754 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 34755 | 1 | — | 0480-tools-1.js |
| itApi | 34756 | 8 | — | 0480-tools-1.js |
| loadCAD | 34765 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 34771 | 4 | — | 0480-tools-1.js |
| cadApi | 34775 | 12 | — | 0480-tools-1.js |
| openCAD | 34787 | 4 | — | 0480-tools-1.js |
| pickCad | 34793 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 34818 | 8 | — | 0480-tools-1.js |
| cadArrived | 34826 | 26 | — | 0480-tools-1.js |
| loadAR | 34853 | 1 | — | 0480-tools-1.js |
| loadAR0 | 34856 | 4 | — | 0480-tools-1.js |
| arApi | 34862 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 34869 | 3 | — | 0480-tools-1.js |
| loadTech | 34875 | 4 | — | 0480-tools-1.js |
| jsonOf | 34879 | 1 | — | 0480-tools-1.js |
| techApi | 34880 | 23 | — | 0480-tools-1.js |
| openTech | 34903 | 3 | — | 0480-tools-1.js |
| openToolLine | 34907 | 1 | — | 0480-tools-1.js |
| itKindOf | 34912 | 17 | — | 0480-tools-1.js |
| itWork | 34929 | 4 | — | 0480-tools-1.js |
| itPreview | 34934 | 8 | — | 0480-tools-1.js |
| itCommit | 34943 | 13 | — | 0480-tools-1.js |
| updateItBand | 34959 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 34975 | 3 | — | 0480-tools-1.js |
| useTool | 34978 | 12 | — | 0480-tools-1.js |
| toolRow | 34990 | 5 | — | 0480-tools-1.js |
| openTools | 34996 | 59 | — | 0480-tools-1.js |
| PH_CATS | 35064 | 2 | — | 0480-tools-1.js |
| PV | 35067 | 23 | — | 0480-tools-1.js |
| PHYS | 35092 | 146 | — | 0480-tools-1.js |
| typedSig | 35240 | 8 | — | 0480-tools-1.js |
| sigRound | 35252 | 17 | — | 0480-tools-1.js |
| unitShow | 35270 | 1 | — | 0480-tools-1.js |
| supNum | 35271 | 1 | — | 0480-tools-1.js |
| unitDim | 35274 | 8 | — | 0480-tools-1.js |
| closedExpr | 35285 | 1 | — | 0480-tools-1.js |
| physValue | 35286 | 16 | — | 0480-tools-1.js |
| physParse | 35303 | 6 | — | 0480-tools-1.js |
| physAsk | 35322 | 1 | — | 0480-tools-1.js |
| physGate | 35324 | 21 | — | 0480-tools-1.js |
| physSolve | 35345 | 52 | — | 0480-tools-1.js |
| openPhysicsTool | 35397 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 35594 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 35595 | 1 | — | 0480-tools-1.js |
| prRng | 35598 | 5 | — | 0480-tools-1.js |
| prGcd | 35603 | 1 | — | 0480-tools-1.js |
| prQ | 35604 | 1 | — | 0480-tools-1.js |
| prQtext | 35605 | 1 | — | 0480-tools-1.js |
| prPoly | 35608 | 9 | — | 0480-tools-1.js |
| prMake | 35618 | 75 | — | 0480-tools-1.js |
| prSteps | 35694 | 1 | — | 0480-tools-1.js |
| prAsk | 35695 | 6 | — | 0480-tools-1.js |
| prAnswer | 35702 | 8 | — | 0480-tools-1.js |
| prParts | 35711 | 7 | — | 0480-tools-1.js |
| prJudge | 35719 | 23 | — | 0480-tools-1.js |
| prHint | 35743 | 11 | — | 0480-tools-1.js |
| prRedo | 35754 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 35755 | 1 | — | 0480-tools-1.js |
| prRedoDel | 35756 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 35760 | 2 | — | 0480-tools-1.js |
| prIsIT | 35762 | 1 | — | 0480-tools-1.js |
| prSub | 35763 | 1 | — | 0480-tools-1.js |
| prGroup4 | 35764 | 1 | — | 0480-tools-1.js |
| prMakeIT | 35765 | 76 | — | 0480-tools-1.js |
| prAskIT | 35841 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 35867 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 35879 | 18 | — | 0480-tools-1.js |
| prHintIT | 35898 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 35926 | 32 | — | 0480-tools-1.js |
| itGoName | 36074 | 6 | — | 0490-tools-2.js |
| itGo | 36080 | 4 | — | 0490-tools-2.js |
| itIndexInto | 36085 | 23 | — | 0490-tools-2.js |
| openITIndex | 36108 | 12 | — | 0490-tools-2.js |
| prPrintPage | 36122 | 13 | — | 0490-tools-2.js |
| prPrint | 36135 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 36145 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 36255 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 36339 | 1 | — | 0490-tools-2.js |
| cardOf | 36348 | 1 | — | 0490-tools-2.js |
| levelName | 36349 | 1 | — | 0490-tools-2.js |
| openLearn | 36350 | 31 | — | 0490-tools-2.js |
| cardGraph | 36382 | 37 | — | 0490-tools-2.js |
| cardExample | 36423 | 18 | — | 0490-tools-2.js |
| cardSection | 36441 | 1 | — | 0490-tools-2.js |
| symLearned | 36458 | 1 | — | 0490-tools-2.js |
| symDictInto | 36459 | 25 | — | 0490-tools-2.js |
| symExample | 36488 | 7 | — | 0490-tools-2.js |
| symSlider | 36496 | 28 | — | 0490-tools-2.js |
| openSymCard | 36525 | 25 | — | 0490-tools-2.js |
| openSymPractice | 36552 | 33 | — | 0490-tools-2.js |
| openCard | 36586 | 35 | — | 0490-tools-2.js |
| autoArgs | 36622 | 1 | — | 0490-tools-2.js |
| openAutoCard | 36623 | 27 | — | 0490-tools-2.js |
| keyWhere | 36654 | 8 | — | 0490-tools-2.js |
| howShown | 36662 | 1 | — | 0490-tools-2.js |
| howGo | 36663 | 1 | — | 0490-tools-2.js |
| howRow | 36664 | 9 | — | 0490-tools-2.js |
| cardForLine | 36674 | 24 | — | 0490-tools-2.js |
| cardKeys | 36699 | 1 | — | 0490-tools-2.js |
| cardHow | 36704 | 7 | — | 0490-tools-2.js |
| lsE | 36712 | 1 | — | 0490-tools-2.js |
| lsS | 36713 | 1 | — | 0490-tools-2.js |
| ownText | 36715 | 1 | — | 0490-tools-2.js |
| lessonFill | 36726 | 10 | — | 0490-tools-2.js |
| prHow | 36738 | 1 | — | 0490-tools-2.js |
| unitSheet | 36741 | 10 | — | 0490-tools-2.js |
| newestLine | 36754 | 1 | — | 0490-tools-2.js |
| openToolId | 36755 | 1 | — | 0490-tools-2.js |
| open3dTry | 36757 | 7 | — | 0490-tools-2.js |
| needLine | 36764 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 36765 | 36 | — | 0490-tools-2.js |
| openAppCard | 36801 | 9 | — | 0490-tools-2.js |
| ownFormulas | 36820 | 4 | — | 0490-tools-2.js |
| openAreaTool | 36825 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 36833 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 36845 | 8 | — | 0500-lists.js |
| openLists | 36853 | 6 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 36877 | 2 | — | 0510-result-actions.js |
| copyActs | 36879 | 1 | — | 0510-result-actions.js |
| valueSheet | 36880 | 6 | — | 0510-result-actions.js |
| resultSheet | 36894 | 11 | — | 0510-result-actions.js |
| shownToEngine | 36907 | 7 | — | 0510-result-actions.js |
| keepResult | 36922 | 8 | — | 0510-result-actions.js |
| keepResultLine | 36932 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 37108 | 208 | S, lastSaved | 0520-settings.js |
| settingsChanged | 37316 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 37358 | 1 | — | 0520-settings.js |
| updateChips | 37359 | 12 | — | 0520-settings.js |
| fitBar | 37379 | 6 | — | 0520-settings.js |
| fitEntry | 37404 | 28 | — | 0520-settings.js |
| fieldInSight | 37434 | 6 | — | 0520-settings.js |
| setPrecisionNow | 37444 | 10 | — | 0520-settings.js |
| precisionOther | 37455 | 6 | — | 0520-settings.js |
| cycle | 37461 | 7 | — | 0520-settings.js |
| quickNow | 37472 | 1 | — | 0520-settings.js |
| quickSheet | 37473 | 21 | sheetResolve | 0520-settings.js |
| setQuick | 37495 | 6 | — | 0520-settings.js |
| saveSettings | 37506 | 7 | lastSaved | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 37524 | 5 | — | 0530-about.js |
| shareApp | 37530 | 6 | — | 0530-about.js |
| sendFeedback | 37538 | 9 | — | 0530-about.js |
| openAbout | 37547 | 53 | — | 0530-about.js |
| loadLicenses | 37601 | 10 | — | 0530-about.js |
| openLicenses | 37611 | 25 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 37640 | 1 | — | 0540-pro.js |
| proPrompt | 37646 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 37683 | 5 | — | 0540-pro.js |
| openTerms | 37691 | 1 | — | 0540-pro.js |
| cautionLine | 37697 | 4 | — | 0540-pro.js |
| joinSentences | 37702 | 4 | — | 0540-pro.js |
| PRO_FIXED | 37707 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 37719 | 1 | — | 0540-pro.js |
| PRO_LINE | 37721 | 24 | — | 0540-pro.js |
| PRO_INFO | 37746 | 32 | — | 0540-pro.js |
| proFeatures | 37782 | 7 | — | 0540-pro.js |
| proIco | 37812 | 6 | — | 0540-pro.js |
| freeFeatures | 37819 | 6 | — | 0540-pro.js |
| openPro | 37825 | 7 | — | 0540-pro.js |
| proStrip | 37836 | 18 | — | 0540-pro.js |
| fillPro | 37854 | 78 | — | 0540-pro.js |
| buyPro | 37932 | 4 | — | 0540-pro.js |
| restorePro | 37936 | 5 | — | 0540-pro.js |
| proChanged | 37942 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 37958 | 30 | — | 0550-export.js |
| plainNumber | 37993 | 4 | — | 0550-export.js |
| clearHistImport | 38005 | 4 | histImport | 0550-export.js |
| importHistory | 38009 | 6 | histImport | 0550-export.js |
| csvContext | 38030 | 6 | — | 0550-export.js |
| readContext | 38036 | 13 | — | 0550-export.js |
| mapSnapshot | 38049 | 1 | — | 0550-export.js |
| fitFormOk | 38054 | 1 | — | 0550-export.js |
| histArith | 38055 | 1 | — | 0550-export.js |
| histValueOk | 38056 | 1 | — | 0550-export.js |
| saysExact | 38059 | 1 | — | 0550-export.js |
| keptValueOk | 38060 | 1 | — | 0550-export.js |
| histDec | 38068 | 1 | — | 0550-export.js |
| histKindCell | 38076 | 1 | — | 0550-export.js |
| histValueCell | 38084 | 1 | — | 0550-export.js |
| histSolFits | 38087 | 9 | — | 0550-export.js |
| histValueFits | 38099 | 21 | — | 0550-export.js |
| histToolFromFile | 38124 | 15 | — | 0550-export.js |
| exprForm | 38143 | 1 | — | 0550-export.js |
| histKeyExpr | 38144 | 1 | — | 0550-export.js |
| histFromComma | 38146 | 7 | — | 0550-export.js |
| histFromFile | 38157 | 6 | — | 0550-export.js |
| histExprFromFile | 38166 | 4 | — | 0550-export.js |
| histMinute | 38172 | 1 | — | 0550-export.js |
| histFileSame | 38185 | 23 | — | 0550-export.js |
| histAnswerKey | 38211 | 6 | — | 0550-export.js |
| histSameLine | 38220 | 2 | — | 0550-export.js |
| renumberRead | 38226 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 38241 | 6 | — | 0550-export.js |
| parseHistoryFile | 38248 | 98 | — | 0550-export.js |
| histCsvKey | 38371 | 1 | — | 0550-export.js |
| readHistoryFile | 38380 | 85 | histPinned | 0550-export.js |
| historyFileText | 38469 | 1 | — | 0550-export.js |
| exportHistory | 38472 | 18 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 38496 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 38501 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 38509 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 38519 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 38525 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 38534 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 38552 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 38582 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 38605 | 7 | — | 0560-quick-ways-into-the.js |
| saveText | 38617 | 11 | savingWhat | 0560-quick-ways-into-the.js |
| fileSaved | 38628 | 15 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 38666 | 7 | — | 0570-back-pause.js |
| resetKeys | 38677 | 5 | — | 0570-back-pause.js |
| resetSheet | 38682 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 38707 | 12 | — | 0570-back-pause.js |
| undoReady | 38721 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 38725 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 38727 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 38730 | 7 | — | 0570-back-pause.js |
| resetAll | 38737 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 38767 | 5 | — | 0570-back-pause.js |
| putBackDefs | 38776 | 23 | — | 0570-back-pause.js |
| defsOf | 38799 | 1 | — | 0570-back-pause.js |
| namesGone | 38801 | 10 | — | 0570-back-pause.js |
| putBackLater | 38814 | 7 | — | 0570-back-pause.js |
| lostSheet | 38823 | 10 | — | 0570-back-pause.js |
| resetUndo | 38833 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 38894 | 7 | — | 0570-back-pause.js |
| backupPartOf | 38903 | 4 | — | 0570-back-pause.js |
| plainObj | 38907 | 1 | — | 0570-back-pause.js |
| keptInner | 38909 | 1 | — | 0570-back-pause.js |
| nameOk | 38911 | 1 | — | 0570-back-pause.js |
| textOk | 38912 | 1 | — | 0570-back-pause.js |
| defVarOk | 38913 | 1 | — | 0570-back-pause.js |
| defFuncOk | 38914 | 1 | — | 0570-back-pause.js |
| symIdsOk | 38917 | 2 | — | 0570-back-pause.js |
| backupValue | 38920 | 57 | — | 0570-back-pause.js |
| backupCheck | 38980 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 39029 | 4 | — | 0570-back-pause.js |
| utf8Size | 39054 | 10 | — | 0570-back-pause.js |
| megabytes | 39064 | 1 | — | 0570-back-pause.js |
| groupedInt | 39065 | 1 | — | 0570-back-pause.js |
| backupOver | 39067 | 35 | — | 0570-back-pause.js |
| backupData | 39103 | 24 | — | 0570-back-pause.js |
| backupExport | 39127 | 31 | — | 0570-back-pause.js |
| backupSaved | 39159 | 12 | — | 0570-back-pause.js |
| backupImportPick | 39173 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 39191 | 13 | — | 0570-back-pause.js |
| backupArrived | 39205 | 7 | — | 0570-back-pause.js |
| backupSheet | 39213 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 39243 | 1 | — | 0570-back-pause.js |
| defineEach | 39245 | 13 | — | 0570-back-pause.js |
| backupApply | 39258 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 39309 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 39310 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 39343 | 3 | — | 0580-boot.js |
| activeSkin | 39346 | 1 | — | 0580-boot.js |
| skinFace | 39348 | 6 | — | 0580-boot.js |
| openSettingAt | 39355 | 8 | — | 0580-boot.js |
| openThemes | 39364 | 5 | — | 0580-boot.js |
| closeSkinTip | 39374 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 39375 | 21 | skinTip | 0580-boot.js |
| tellBars | 39399 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 39409 | 7 | — | 0580-boot.js |
| addKeyHint | 39417 | 4 | — | 0580-boot.js |
| syncKeyHints | 39421 | 6 | — | 0580-boot.js |
| fitKeyHints | 39429 | 13 | — | 0580-boot.js |
| applyTheme | 39443 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 39474 | 18 | ratesTime | 0580-boot.js |
| localizeStatic | 39499 | 19 | — | 0580-boot.js |
| chooseLanguage | 39521 | 5 | — | 0580-boot.js |
| langAutoLabel | 39527 | 5 | — | 0580-boot.js |
| langAutoNote | 39532 | 1 | — | 0580-boot.js |
| setLanguage | 39533 | 27 | — | 0580-boot.js |
| laterScript | 39589 | 23 | — | 0580-boot.js |
| holdTaps | 39614 | 18 | — | 0580-boot.js |
| readKatex | 39633 | 19 | — | 0580-boot.js |
| wordsMoved | 39656 | 7 | — | 0580-boot.js |
| afterStart | 39663 | 1 | — | 0580-boot.js |
| boot | 39664 | 34 | — | 0580-boot.js |
| startEngine | 39700 | 1 | engineTry | 0580-boot.js |
| tryEngine | 39702 | 47 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
| bootInTwo | 39749 | 7 | — | 0580-boot.js |
