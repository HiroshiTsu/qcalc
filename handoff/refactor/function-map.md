# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 34,409、ページの関数の一番上の関数 1,505、共有の変数（let）133。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 21569 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 28925 | 700 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 28060 | 646 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 22942 | 512 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 21313 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 4734 | 233 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 25951 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 24359 | 208 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15169 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 32151 | 198 | settings | 0520-settings.js |
| liquidPaint | 20399 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 23579 | 193 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openWhole | 8160 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| openPhysicsTool | 30585 | 189 | tools | 0480-tools-1.js |
| surfacePaint | 19393 | 177 | 3D plot | 0300-3d-plot-2.js |
| openPlot | 12412 | 174 | sliders (1.15.0) | 0190-sliders.js |
| build3d | 17732 | 174 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 15392 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| compute3d | 18489 | 161 | 3D plot | 0290-3d-plot-1.js |
| liquidMesh | 20191 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 29625 | 157 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 27665 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 24640 | 148 | user definitions | 0380-user-definitions.js |
| PHYS | 30343 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 15955 | 141 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 14916 | 139 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 14672 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13048 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 19865 | 133 | 3D plot | 0300-3d-plot-2.js |
| casTry | 4178 | 130 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 10419 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1306 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2254 | 19 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 26181 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1205 | 13 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 9891 | 33 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1313 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 1760 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 1995 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 24814 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7328 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2219 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 24920 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 27938 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1310 | 43 | 2 | keepLine, releaseKept |
| histSel | 1286 | 12 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1315 | 7 | 2 | liveCell, liveCellOff |
| page | 1595 | 7 | 2 | setPage, settingsChanged |
| sugData | 11304 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 34037 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1286 | 4 | 2 | closeNews, showNews |
| fromBand | 1316 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 448 | 3 | 2 | ansAgain, ansBack |
| committing | 4711 | 3 | 2 | commit, commitWork |
| skinTip | 34102 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1286 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1315 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1386 | 2 | 2 | autoFold, foldKeys |
| stopping | 4711 | 2 | 2 | commit, commitWork |
| refitT | 569 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 631 | 1 | 2 | openSettings, saveSettings |
| selSeq | 1286 | 1 | 2 | closeHistSelect, updateSelected |
| livePending | 1314 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 4711 | 1 | 2 | commitWork, startEngine |
| nextOpts | 10750 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11304 | 1 | 2 | invalidateCatalogs, loadSugData |
| sugSeq | 11304 | 1 | 2 | keepLine, updateSuggest |
| histImport | 32929 | 1 | 2 | clearHistImport, importHistory |
| S | 601 | 79 | 1 | openSettings |
| NF | 671 | 45 | 1 | applyNumFmt |
| commaMode | 671 | 36 | 1 | applyNumFmt |
| engineReady | 2774 | 11 | 1 | startEngine |
| ansNos | 1221 | 8 | 1 | setAnsNos |
| PRO | 822 | 6 | 1 | proChanged |
| keysFolded | 1804 | 6 | 1 | foldKeys |
| dualKeys | 1760 | 5 | 1 | applyDualKeys |
| histTouching | 1329 | 4 | 1 | histTouchEnd |
| rpnKeys | 1713 | 4 | 1 | buildKeypad |
| digitsSeen | 25451 | 4 | 1 | digitsMark |
| histReveal | 1319 | 3 | 1 | revealHistLine |
| pinch | 1446 | 3 | 1 | bindPinch |
| olderJob | 7328 | 3 | 1 | renderHistory |
| engineName | 32448 | 3 | 1 | startEngine |
| toastTimer | 289 | 2 | 1 | toast |
| ansFromPage | 458 | 2 | 1 | setAnsFromPage |
| memory | 1288 | 2 | 1 | memOp |
| liveRes | 1314 | 2 | 1 | showPreview |
| progEl | 1932 | 2 | 1 | progBand |
| previewTimer | 2774 | 2 | 1 | exprChanged |
| busyTimer | 4711 | 2 | 1 | commitWork |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 274 | 1 | — | 0020-helpers.js |
| trf | 277 | 1 | — | 0020-helpers.js |
| debounce | 282 | 1 | — | 0020-helpers.js |
| vibrate | 283 | 1 | — | 0020-helpers.js |
| own | 287 | 1 | — | 0020-helpers.js |
| toast | 292 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 305 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 310 | 4 | — | 0020-helpers.js |
| copyText | 316 | 4 | — | 0020-helpers.js |
| openUrl | 320 | 4 | — | 0020-helpers.js |
| manualLang | 334 | 1 | — | 0020-helpers.js |
| manualUrl | 335 | 1 | — | 0020-helpers.js |
| manualPdf | 336 | 1 | — | 0020-helpers.js |
| loadManual | 337 | 11 | — | 0020-helpers.js |
| openManualWeb | 349 | 4 | — | 0020-helpers.js |
| openManual | 354 | 13 | — | 0020-helpers.js |
| renderManual | 367 | 32 | — | 0020-helpers.js |
| manualGo | 399 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 464 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 547 | 1 | — | 0040-settings.js |
| clampText | 548 | 1 | — | 0040-settings.js |
| textFactor | 549 | 1 | — | 0040-settings.js |
| textScale | 550 | 1 | — | 0040-settings.js |
| histScale | 551 | 1 | — | 0040-settings.js |
| wrapMode | 559 | 1 | — | 0040-settings.js |
| wrapChars | 560 | 1 | — | 0040-settings.js |
| applyWrap | 561 | 5 | — | 0040-settings.js |
| applyTextSize | 570 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 586 | 5 | refitT | 0040-settings.js |
| setTextFactor | 593 | 8 | — | 0040-settings.js |
| saveSettings | 632 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 653 | 4 | — | 0050-number-format.js |
| localeFormat | 660 | 11 | — | 0050-number-format.js |
| groupLike | 678 | 14 | — | 0050-number-format.js |
| applyNumFmt | 693 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 712 | 13 | — | 0050-number-format.js |
| isDigit | 725 | 1 | — | 0050-number-format.js |
| ungroupDots | 731 | 4 | — | 0050-number-format.js |
| toInternal | 735 | 10 | — | 0050-number-format.js |
| toDisplay | 746 | 8 | — | 0050-number-format.js |
| mathSource | 757 | 13 | — | 0050-number-format.js |
| commaMath | 771 | 17 | — | 0050-number-format.js |
| decSign | 789 | 1 | — | 0050-number-format.js |
| formatProblem | 791 | 19 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 823 | 8 | — | 0060-pro.js |
| proOffered | 831 | 1 | — | 0060-pro.js |
| hasPro | 832 | 1 | — | 0060-pro.js |
| proGate | 903 | 6 | — | 0060-pro.js |
| maxPrecision | 909 | 1 | — | 0060-pro.js |
| try3dLeft | 919 | 4 | — | 0060-pro.js |
| can3d | 923 | 1 | — | 0060-pro.js |
| TRY3D_LINE | 925 | 1 | — | 0060-pro.js |
| may3d | 927 | 1 | — | 0060-pro.js |
| open3dOk | 929 | 6 | — | 0060-pro.js |
| startTry3d | 935 | 6 | — | 0060-pro.js |
| endTry3d | 942 | 7 | — | 0060-pro.js |
| showTry3d | 949 | 1 | — | 0060-pro.js |
| trycadLeft | 954 | 1 | — | 0060-pro.js |
| trycadMark | 958 | 1 | — | 0060-pro.js |
| trycadWasOn | 959 | 1 | — | 0060-pro.js |
| cadOk | 960 | 12 | — | 0060-pro.js |
| endTrycad | 972 | 6 | — | 0060-pro.js |
| left3d | 980 | 6 | — | 0060-pro.js |
| reviewApi | 1010 | 4 | — | 0060-pro.js |
| reviewRec | 1014 | 1 | — | 0060-pro.js |
| installTime | 1022 | 6 | — | 0060-pro.js |
| reviewWhy | 1029 | 17 | — | 0060-pro.js |
| reviewMoment | 1047 | 6 | — | 0060-pro.js |
| askReview | 1053 | 6 | — | 0060-pro.js |
| reviewNote | 1059 | 1 | — | 0060-pro.js |
| noteUse | 1065 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1070 | 8 | — | 0060-pro.js |
| reviewDone | 1079 | 7 | — | 0060-pro.js |
| decimalsOnly | 1093 | 1 | — | 0060-pro.js |
| optsFor | 1094 | 4 | — | 0060-pro.js |
| addNotes | 1101 | 4 | — | 0060-pro.js |
| exactBeside | 1108 | 4 | — | 0060-pro.js |
| plainerForms | 1112 | 16 | — | 0060-pro.js |
| engineOpts | 1128 | 7 | — | 0060-pro.js |
| timeLimit | 1138 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1158 | 14 | — | 0070-history.js |
| histLineCheck | 1193 | 1 | — | 0070-history.js |
| numberLines | 1206 | 6 | histNo | 0070-history.js |
| ansSkip | 1220 | 1 | — | 0070-history.js |
| setAnsNos | 1229 | 4 | ansNos | 0070-history.js |
| ansOf | 1235 | 13 | — | 0070-history.js |
| ansFollowHistory | 1250 | 12 | — | 0070-history.js |
| ansNowIndex | 1263 | 6 | — | 0070-history.js |
| saveHistoryNow | 1276 | 1 | — | 0070-history.js |
| trimHistory | 1279 | 6 | — | 0070-history.js |
| clip | 1291 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1340 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1346 | 1 | — | 0080-elements-1.js |
| histUser | 1347 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1348 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1374 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1389 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1400 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1422 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1428 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1447 | 1 | — | 0080-elements-1.js |
| pinchApply | 1450 | 9 | — | 0080-elements-1.js |
| freezeLong | 1463 | 9 | — | 0080-elements-1.js |
| thawLong | 1472 | 1 | — | 0080-elements-1.js |
| bindPinch | 1473 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1581 | 1 | — | 0080-elements-1.js |
| makeKey | 1620 | 43 | — | 0080-elements-1.js |
| bindPress | 1666 | 26 | — | 0080-elements-1.js |
| openVarPop | 1695 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1709 | 1 | — | 0080-elements-1.js |
| buildKeypad | 1714 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 1762 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 1785 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 1786 | 12 | — | 0080-elements-1.js |
| foldKeys | 1805 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 1821 | 35 | — | 0080-elements-1.js |
| setPage | 1856 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 1869 | 13 | — | 0080-elements-1.js |
| updateToolbar | 1882 | 9 | — | 0080-elements-1.js |
| progOn | 1902 | 1 | — | 0080-elements-1.js |
| progDigitOk | 1903 | 4 | — | 0080-elements-1.js |
| progType | 1908 | 7 | — | 0080-elements-1.js |
| progInt | 1916 | 5 | — | 0080-elements-1.js |
| progParts | 1921 | 11 | — | 0080-elements-1.js |
| progBand | 1933 | 10 | progEl | 0080-elements-1.js |
| progSave | 1943 | 1 | — | 0080-elements-1.js |
| rpnClean | 1959 | 9 | — | 0080-elements-1.js |
| rpnItem | 1969 | 8 | — | 0080-elements-1.js |
| rpnLine | 1978 | 1 | — | 0080-elements-1.js |
| rpnFill | 1980 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 1987 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 1994 | 1 | — | 0080-elements-1.js |
| rpnSave | 1996 | 1 | — | 0080-elements-1.js |
| rpnSnap | 1997 | 1 | — | 0080-elements-1.js |
| rpnKey | 2001 | 7 | — | 0080-elements-1.js |
| rpnArg | 2011 | 14 | — | 0080-elements-1.js |
| rpnWork | 2028 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2038 | 1 | — | 0080-elements-1.js |
| rpnTake | 2039 | 15 | — | 0080-elements-1.js |
| rpnOp | 2054 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2079 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2090 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2101 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2107 | 7 | — | 0080-elements-1.js |
| rpnShown | 2118 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2131 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2162 | 6 | — | 0080-elements-1.js |
| progRefresh | 2169 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2174 | 37 | progSeq | 0080-elements-1.js |
| offerUndo | 2220 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2225 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2243 | 8 | — | 0080-elements-1.js |
| tgt | 2255 | 1 | — | 0080-elements-1.js |
| targetChanged | 2256 | 1 | — | 0080-elements-1.js |
| boxSelected | 2258 | 1 | — | 0080-elements-1.js |
| insert | 2259 | 32 | — | 0080-elements-1.js |
| naturalKey | 2296 | 17 | — | 0080-elements-1.js |
| naturalMove | 2315 | 11 | — | 0080-elements-1.js |
| mlOn | 2333 | 1 | — | 0080-elements-1.js |
| mlLoad | 2334 | 10 | — | 0080-elements-1.js |
| mlSetup | 2345 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2374 | 1 | — | 0080-elements-1.js |
| mlFromField | 2377 | 12 | — | 0080-elements-1.js |
| mlChanged | 2390 | 12 | — | 0080-elements-1.js |
| mlTidy | 2405 | 5 | — | 0080-elements-1.js |
| mlWords | 2411 | 5 | — | 0080-elements-1.js |
| mlTeX | 2421 | 15 | — | 0080-elements-1.js |
| mlInsert | 2437 | 11 | — | 0080-elements-1.js |
| mlAction | 2449 | 9 | — | 0080-elements-1.js |
| action | 2458 | 86 | — | 0080-elements-1.js |
| toggleKeyboard | 2545 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2658 | 14 | — | 0080-elements-1.js |
| autosize | 2672 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2694 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2701 | 15 | — | 0080-elements-1.js |
| revealX | 2716 | 15 | — | 0080-elements-1.js |
| focusExpr | 2731 | 10 | — | 0080-elements-1.js |
| normalizeJa | 2745 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 2752 | 12 | — | 0090-elements-2.js |
| normalizeField | 2764 | 7 | — | 0090-elements-2.js |
| noteField | 2781 | 9 | — | 0090-elements-2.js |
| stepField | 2790 | 13 | — | 0090-elements-2.js |
| syncTyping | 2805 | 1 | — | 0090-elements-2.js |
| exprChanged | 2806 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 2827 | 1 | — | 0090-elements-2.js |
| updateMathView | 2831 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 2861 | 8 | — | 0090-elements-2.js |
| mathMarks | 2872 | 9 | — | 0090-elements-2.js |
| naturalSource | 2884 | 8 | — | 0090-elements-2.js |
| revealAt | 2892 | 10 | — | 0090-elements-2.js |
| revealIn | 2903 | 5 | — | 0090-elements-2.js |
| inputNotes | 2937 | 72 | — | 0090-elements-2.js |
| withNotes | 3010 | 10 | — | 0090-elements-2.js |
| previewFor | 3022 | 26 | — | 0090-elements-2.js |
| runPreview | 3048 | 32 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3086 | 16 | — | 0090-elements-2.js |
| shownText | 3103 | 6 | — | 0090-elements-2.js |
| displayResult | 3109 | 6 | — | 0090-elements-2.js |
| copyResultText | 3117 | 5 | — | 0090-elements-2.js |
| latexOf | 3125 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3159 | 20 | — | 0090-elements-2.js |
| ungroupText | 3181 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3187 | 4 | — | 0090-elements-2.js |
| resultText | 3191 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3202 | 40 | — | 0090-elements-2.js |
| supText | 3255 | 1 | — | 0090-elements-2.js |
| topApprox | 3257 | 13 | — | 0090-elements-2.js |
| resultLines | 3271 | 7 | — | 0090-elements-2.js |
| hasUnits | 3279 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3284 | 7 | — | 0090-elements-2.js |
| numberNodes | 3294 | 41 | — | 0090-elements-2.js |
| plainInto | 3336 | 13 | — | 0090-elements-2.js |
| groupText | 3355 | 14 | — | 0090-elements-2.js |
| mathWords | 3373 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3437 | 8 | — | 0090-elements-2.js |
| mjLoad | 3451 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3471 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3508 | 7 | — | 0090-elements-2.js |
| showResult | 3515 | 20 | — | 0090-elements-2.js |
| fitLines | 3537 | 27 | — | 0090-elements-2.js |
| mathResult | 3570 | 5 | — | 0090-elements-2.js |
| isMisplaced | 3710 | 1 | — | 0090-elements-2.js |
| ignoredNote | 3711 | 6 | — | 0090-elements-2.js |
| endsOpen | 3718 | 1 | — | 0090-elements-2.js |
| localMessage | 3719 | 13 | — | 0090-elements-2.js |
| sayable | 3740 | 1 | — | 0090-elements-2.js |
| POLE | 3741 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 3742 | 1 | — | 0090-elements-2.js |
| typedCall | 3744 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 3755 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 3768 | 1 | — | 0100-giac-1.js |
| casKind | 3769 | 15 | — | 0100-giac-1.js |
| casRuleForm | 3788 | 11 | — | 0100-giac-1.js |
| casUnsolved | 3800 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 3810 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 3820 | 10 | — | 0100-giac-1.js |
| casHint | 3832 | 13 | — | 0100-giac-1.js |
| casLoad | 3848 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 3852 | 9 | — | 0100-giac-1.js |
| casFailText | 3863 | 1 | — | 0100-giac-1.js |
| casPlain | 3870 | 1 | — | 0100-giac-1.js |
| casShownPlain | 3871 | 1 | — | 0100-giac-1.js |
| casPlainReply | 3876 | 6 | — | 0100-giac-1.js |
| casSame | 3883 | 5 | — | 0100-giac-1.js |
| casNum | 3904 | 6 | — | 0100-giac-1.js |
| casClose | 3912 | 5 | — | 0100-giac-1.js |
| ckVerdict | 3917 | 1 | — | 0100-giac-1.js |
| listOf | 3918 | 1 | — | 0100-giac-1.js |
| casCheck | 3919 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4027 | 5 | — | 0100-giac-1.js |
| casDefinite | 4037 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4089 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4121 | 23 | — | 0100-giac-1.js |
| topSplit | 4145 | 9 | — | 0100-giac-1.js |
| casAngled | 4160 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4166 | 12 | — | 0100-giac-1.js |
| casTry | 4178 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4313 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4332 | 65 | — | 0100-giac-1.js |
| topArgs | 4398 | 10 | — | 0100-giac-1.js |
| engineForm | 4412 | 77 | — | 0100-giac-1.js |
| exactAgain | 4500 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4511 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4548 | 15 | — | 0100-giac-1.js |
| quantityName | 4563 | 1 | — | 0100-giac-1.js |
| dimText | 4565 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4577 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4582 | 25 | — | 0100-giac-1.js |
| showPreview | 4615 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4627 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4628 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4629 | 35 | — | 0100-giac-1.js |
| inchHint | 4667 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4678 | 1 | — | 0100-giac-1.js |
| symbolNote | 4679 | 12 | — | 0100-giac-1.js |
| inchNote | 4691 | 11 | — | 0100-giac-1.js |
| cutMessage | 4703 | 6 | — | 0100-giac-1.js |
| commit | 4722 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 4734 | 233 | busyTimer, commitGen, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 4982 | 1 | — | 0100-giac-1.js |
| keptStale | 4983 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 4985 | 1 | — | 0100-giac-1.js |
| flashRecorded | 4989 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 4996 | 40 | kept, sugSeq, tapMarks | 0100-giac-1.js |
| keptFit | 5040 | 19 | — | 0100-giac-1.js |
| releaseKept | 5061 | 31 | kept | 0100-giac-1.js |
| keptCut | 5097 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5145 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5166 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5176 | 16 | — | 0100-giac-1.js |
| definitionMade | 5192 | 27 | — | 0100-giac-1.js |
| setInput | 5220 | 8 | — | 0100-giac-1.js |
| ansResolved | 5234 | 13 | — | 0110-giac-2.js |
| ansAgain | 5252 | 22 | ansLater | 0110-giac-2.js |
| announce | 5297 | 7 | — | 0110-giac-2.js |
| formBoxes | 5330 | 1 | — | 0110-giac-2.js |
| cfRow | 5332 | 1 | — | 0110-giac-2.js |
| cfCol | 5333 | 1 | — | 0110-giac-2.js |
| cfOp | 5334 | 1 | — | 0110-giac-2.js |
| cfBig | 5335 | 1 | — | 0110-giac-2.js |
| cfT | 5336 | 1 | — | 0110-giac-2.js |
| cfLbl | 5337 | 1 | — | 0110-giac-2.js |
| textWidth | 5437 | 1 | — | 0110-giac-2.js |
| cfTeX | 5439 | 1 | — | 0110-giac-2.js |
| renderTeX | 5440 | 4 | — | 0110-giac-2.js |
| scanBox | 5448 | 11 | — | 0110-giac-2.js |
| boxText | 5460 | 5 | — | 0110-giac-2.js |
| isName | 5465 | 1 | — | 0110-giac-2.js |
| asUnknown | 5468 | 5 | — | 0110-giac-2.js |
| formUnknown | 5476 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5478 | 9 | — | 0110-giac-2.js |
| formVar | 5488 | 5 | — | 0110-giac-2.js |
| formValue | 5493 | 10 | — | 0110-giac-2.js |
| eqNames | 5504 | 4 | — | 0110-giac-2.js |
| countEq | 5508 | 1 | — | 0110-giac-2.js |
| formProblems | 5510 | 36 | — | 0110-giac-2.js |
| formMissing | 5547 | 9 | — | 0110-giac-2.js |
| openForm | 5557 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 5678 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 5740 | 24 | — | 0110-giac-2.js |
| matrixLayout | 5764 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 5814 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 5818 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 5853 | 7 | — | 0110-giac-2.js |
| showCellPos | 5860 | 5 | — | 0110-giac-2.js |
| matrixExpr | 5865 | 26 | — | 0110-giac-2.js |
| equationsLayout | 5893 | 10 | — | 0110-giac-2.js |
| saveEqCells | 5903 | 1 | — | 0110-giac-2.js |
| buildEquations | 5904 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 5938 | 2 | — | 0110-giac-2.js |
| removeEquation | 5940 | 10 | — | 0110-giac-2.js |
| eqVarNames | 5951 | 6 | — | 0110-giac-2.js |
| eqSide | 5958 | 5 | — | 0110-giac-2.js |
| solveExpr | 5963 | 13 | — | 0110-giac-2.js |
| matrixProblem | 5977 | 4 | — | 0110-giac-2.js |
| closeForm | 5981 | 11 | editTarget | 0110-giac-2.js |
| formNext | 5993 | 4 | — | 0110-giac-2.js |
| focusBox | 6000 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6009 | 11 | — | 0110-giac-2.js |
| formEnter | 6023 | 17 | — | 0110-giac-2.js |
| formChanged | 6040 | 63 | — | 0110-giac-2.js |
| revealResult | 6107 | 14 | — | 0110-giac-2.js |
| formInsert | 6122 | 17 | — | 0110-giac-2.js |
| formCalculate | 6139 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6164 | 8 | — | 0110-giac-2.js |
| formRestore | 6172 | 8 | — | 0110-giac-2.js |
| formRemember | 6181 | 19 | — | 0110-giac-2.js |
| keepDraft | 6203 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6208 | 5 | — | 0110-giac-2.js |
| formStep | 6214 | 14 | — | 0110-giac-2.js |
| formClear | 6228 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6239 | 23 | — | 0110-giac-2.js |
| matrixCells | 6263 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6273 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6286 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6303 | 6 | — | 0110-giac-2.js |
| pasteValue | 6311 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6319 | 10 | — | 0110-giac-2.js |
| pastedValues | 6330 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6341 | 48 | — | 0110-giac-2.js |
| pastedExpr | 6396 | 8 | — | 0110-giac-2.js |
| pasteToHistory | 6404 | 26 | — | 0110-giac-2.js |
| undoPasteToHistory | 6430 | 27 | — | 0110-giac-2.js |
| parseBlock | 6457 | 17 | — | 0110-giac-2.js |
| formPaste | 6474 | 42 | — | 0110-giac-2.js |
| splitTop | 6518 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6529 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6572 | 8 | — | 0110-giac-2.js |
| hasX | 6586 | 1 | — | 0110-giac-2.js |
| hasVar | 6587 | 1 | — | 0110-giac-2.js |
| r6 | 6588 | 1 | — | 0110-giac-2.js |
| eqVars | 6589 | 4 | — | 0110-giac-2.js |
| formGraphable | 6593 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6613 | 11 | — | 0110-giac-2.js |
| around | 6624 | 1 | — | 0110-giac-2.js |
| pairText | 6625 | 1 | — | 0110-giac-2.js |
| formGraph | 6626 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 6710 | 11 | — | 0120-giac-3.js |
| plotSystem | 6722 | 15 | — | 0120-giac-3.js |
| matrixRows | 6748 | 15 | — | 0120-giac-3.js |
| graphRoute | 6763 | 32 | — | 0120-giac-3.js |
| graphOf | 6795 | 23 | — | 0120-giac-3.js |
| graphLabel | 6819 | 2 | — | 0120-giac-3.js |
| plottable | 6826 | 3 | — | 0120-giac-3.js |
| updateNextBox | 6835 | 1 | — | 0120-giac-3.js |
| beforeClose | 6837 | 4 | — | 0120-giac-3.js |
| selectBox | 6843 | 17 | — | 0120-giac-3.js |
| firstPart | 6862 | 5 | — | 0120-giac-3.js |
| lineRefs | 6874 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 6875 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 6897 | 16 | — | 0120-giac-3.js |
| insertText | 6916 | 7 | — | 0120-giac-3.js |
| wrapValue | 6923 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 6937 | 7 | — | 0120-giac-3.js |
| roundHowText | 6945 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 6951 | 20 | — | 0120-giac-3.js |
| approxDecimal | 6976 | 4 | — | 0120-giac-3.js |
| halfUlp | 6981 | 5 | — | 0120-giac-3.js |
| applyUnc | 6988 | 9 | — | 0120-giac-3.js |
| settlePM | 7001 | 1 | — | 0120-giac-3.js |
| settleUnc | 7006 | 14 | — | 0120-giac-3.js |
| pmRight | 7038 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7039 | 1 | — | 0120-giac-3.js |
| lossKind | 7040 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7055 | 1 | — | 0120-giac-3.js |
| lossFound | 7058 | 17 | — | 0120-giac-3.js |
| settleLoss | 7077 | 31 | — | 0120-giac-3.js |
| lossPreview | 7110 | 6 | — | 0120-giac-3.js |
| decParts | 7117 | 6 | — | 0120-giac-3.js |
| sigDigits | 7124 | 1 | — | 0120-giac-3.js |
| roundSig | 7126 | 12 | — | 0120-giac-3.js |
| decAgree | 7139 | 7 | — | 0120-giac-3.js |
| curPrecision | 7147 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7151 | 1 | — | 0120-giac-3.js |
| ansBack | 7167 | 10 | ansLater | 0120-giac-3.js |
| hpGet | 7181 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7183 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7187 | 5 | — | 0120-giac-3.js |
| refApprox | 7193 | 10 | — | 0120-giac-3.js |
| refineRefs | 7207 | 19 | — | 0120-giac-3.js |
| endsWithValue | 7238 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7250 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7256 | 4 | — | 0120-giac-3.js |
| insertResult | 7261 | 32 | tapRef | 0120-giac-3.js |
| addTapMark | 7295 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7304 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7306 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7312 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7313 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7321 | 1 | — | 0120-giac-3.js |
| renderHistory | 7329 | 39 | histPinned, olderJob, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7368 | 4 | — | 0120-giac-3.js |
| drawOlder | 7372 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7387 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7391 | 12 | — | 0120-giac-3.js |
| historyItem | 7404 | 52 | — | 0120-giac-3.js |
| fitResultBox | 7458 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7484 | 16 | — | 0120-giac-3.js |
| oneItems | 7505 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 7506 | 1 | — | 0120-giac-3.js |
| oneLineMay | 7507 | 11 | — | 0120-giac-3.js |
| oneLines | 7518 | 14 | — | 0120-giac-3.js |
| edgeFade | 7534 | 6 | — | 0120-giac-3.js |
| fadeSel | 7544 | 1 | — | 0120-giac-3.js |
| fadesIn | 7545 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 7558 | 9 | — | 0120-giac-3.js |
| bindLongPress | 7567 | 22 | — | 0120-giac-3.js |
| placeNumbers | 7593 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 7644 | 1 | — | 0120-giac-3.js |
| lineFsApply | 7645 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 7653 | 32 | sheetResolve | 0120-giac-3.js |
| historyMenu | 7685 | 89 | — | 0120-giac-3.js |
| functionOfX | 7777 | 8 | — | 0120-giac-3.js |
| outerParens | 7786 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 7805 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 7864 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 7874 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 7884 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 7897 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 7901 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 7913 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 7924 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 7927 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 7947 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 7953 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 7954 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 7961 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 7988 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8008 | 101 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8118 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8160 | 189 | wholeSeq, wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8349 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8414 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8446 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8466 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 9578 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 9590 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 9613 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 9616 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 9620 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 9637 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 9638 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 9650 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 9661 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 9723 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 9762 | 112 | histPinned, sheetResolve, stepSeq | 0140-next-steps-and-details-2.js |
| historyChanged | 9875 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 9917 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 9924 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 9925 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 9938 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 9939 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 9940 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 9946 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 9972 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 9980 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10046 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10088 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10097 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10106 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10115 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10125 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10139 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10155 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10160 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10172 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10173 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10174 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10175 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10179 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10182 | 7 | — | 0150-a-line-of-the.js |
| ansIdx | 10190 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10191 | 9 | — | 0150-a-line-of-the.js |
| snapEntry | 10203 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10204 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10206 | 26 | — | 0150-a-line-of-the.js |
| editDependents | 10234 | 12 | — | 0150-a-line-of-the.js |
| isAnsNow | 10249 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10250 | 10 | — | 0150-a-line-of-the.js |
| redrawEntries | 10260 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10273 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10307 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10319 | 91 | histEdit | 0150-a-line-of-the.js |
| tapButton | 10411 | 6 | — | 0150-a-line-of-the.js |
| sheet | 10420 | 17 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 10437 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 10446 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 10467 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 10473 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 10494 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 10500 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 10510 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 10525 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 10557 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 10562 | 36 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 10599 | 9 | undoText | 0150-a-line-of-the.js |
| panel | 10612 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 10656 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 10723 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 10731 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 10751 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 10756 | 14 | — | 0160-examples.js |
| runStarter | 10770 | 6 | nextOpts | 0160-examples.js |
| useExample | 10918 | 5 | — | 0160-examples.js |
| openExamples | 10923 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 10957 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 10992 | 7 | — | 0170-catalogs.js |
| catName | 11036 | 1 | — | 0170-catalogs.js |
| openCatalog | 11171 | 73 | — | 0170-catalogs.js |
| catalogRow | 11244 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11277 | 11 | — | 0170-catalogs.js |
| useItem | 11288 | 5 | — | 0170-catalogs.js |
| unitText | 11330 | 5 | — | 0170-catalogs.js |
| loadSugData | 11335 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11342 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11370 | 11 | — | 0170-catalogs.js |
| lookupUnit | 11381 | 15 | — | 0170-catalogs.js |
| unitsIn | 11398 | 14 | — | 0170-catalogs.js |
| unitNote | 11412 | 1 | — | 0170-catalogs.js |
| conversionChips | 11414 | 13 | — | 0170-catalogs.js |
| nameChips | 11429 | 38 | — | 0170-catalogs.js |
| unitCategory | 11468 | 4 | — | 0170-catalogs.js |
| showSuggest | 11472 | 11 | — | 0170-catalogs.js |
| applySuggest | 11484 | 15 | — | 0170-catalogs.js |
| ARG_WORDS | 11504 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 11544 | 62 | — | 0170-catalogs.js |
| argContext | 11611 | 18 | — | 0170-catalogs.js |
| updateArgHint | 11629 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 11664 | 12 | sugSeq | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 11692 | 1 | — | 0180-plot.js |
| topParts | 11694 | 12 | — | 0180-plot.js |
| topEquals | 11707 | 9 | — | 0180-plot.js |
| lineItems | 11719 | 28 | — | 0180-plot.js |
| equal2dKey | 11751 | 1 | — | 0180-plot.js |
| equal2dFor | 11752 | 9 | — | 0180-plot.js |
| plotItems | 11761 | 7 | — | 0180-plot.js |
| boxKind | 11769 | 1 | — | 0180-plot.js |
| tRange | 11771 | 1 | — | 0180-plot.js |
| sampleCurve | 11773 | 27 | — | 0180-plot.js |
| marchCells | 11802 | 48 | — | 0180-plot.js |
| gridAxis | 11850 | 1 | — | 0180-plot.js |
| computeImplicit | 11852 | 45 | — | 0180-plot.js |
| implicitWindow | 11898 | 8 | — | 0180-plot.js |
| shownExpr | 11909 | 1 | — | 0180-plot.js |
| setItems | 11910 | 25 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 11947 | 1 | — | 0190-sliders.js |
| sliderLetters | 11949 | 13 | — | 0190-sliders.js |
| withSliders | 11963 | 4 | — | 0190-sliders.js |
| sliderOf | 11970 | 9 | — | 0190-sliders.js |
| sliderSet | 11979 | 5 | — | 0190-sliders.js |
| sliderNum | 11985 | 5 | — | 0190-sliders.js |
| sliderValues | 11990 | 5 | — | 0190-sliders.js |
| sliderShown | 11995 | 1 | — | 0190-sliders.js |
| sliderBox | 11998 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12124 | 22 | — | 0190-sliders.js |
| sliderGif | 12148 | 39 | — | 0190-sliders.js |
| frameWithBand | 12188 | 12 | — | 0190-sliders.js |
| closedCurve | 12202 | 6 | — | 0190-sliders.js |
| selfCrossings | 12214 | 35 | — | 0190-sliders.js |
| crossesItself | 12249 | 38 | — | 0190-sliders.js |
| overlapShare | 12290 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12326 | 1 | — | 0190-sliders.js |
| curveValue | 12327 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12341 | 23 | — | 0190-sliders.js |
| computeCurves | 12364 | 9 | — | 0190-sliders.js |
| curvesBox | 12374 | 8 | — | 0190-sliders.js |
| drawCurves | 12382 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 12402 | 10 | — | 0190-sliders.js |
| openPlot | 12412 | 174 | — | 0190-sliders.js |
| openPlotWith | 12594 | 30 | — | 0190-sliders.js |
| askEngine | 12630 | 4 | — | 0190-sliders.js |
| numValue | 12638 | 4 | — | 0190-sliders.js |
| exactText | 12643 | 4 | — | 0190-sliders.js |
| applyPending | 12648 | 35 | — | 0190-sliders.js |
| compute | 12683 | 84 | — | 0190-sliders.js |
| autoView | 12767 | 50 | — | 0190-sliders.js |
| ctlRoom | 12818 | 4 | — | 0190-sliders.js |
| withoutRoom | 12823 | 5 | — | 0190-sliders.js |
| gifRoom | 12829 | 5 | — | 0190-sliders.js |
| niceStep | 12834 | 6 | — | 0190-sliders.js |
| engineNum | 12841 | 3 | — | 0190-sliders.js |
| fmt | 12845 | 7 | — | 0190-sliders.js |
| gridValues | 12854 | 8 | — | 0190-sliders.js |
| viewOk | 12863 | 4 | — | 0190-sliders.js |
| draw | 12867 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 12978 | 27 | — | 0190-sliders.js |
| shortValue | 13007 | 10 | — | 0190-sliders.js |
| zoom | 13017 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13048 | 134 | — | 0190-sliders.js |
| showPoint | 13182 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13208 | 42 | — | 0200-calculus-in-the-2d.js |
| measRound | 13254 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13255 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13260 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13276 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13280 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13281 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13296 | 26 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 13322 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 13329 | 14 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 13344 | 31 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 13385 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 13389 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 13390 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 13392 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 13401 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 13412 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 13423 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 13434 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 13458 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 13471 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 13492 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 13499 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 13506 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 13525 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 13543 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 13545 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 13558 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 13585 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 13587 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 13592 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 13605 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 13613 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 13615 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 13634 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 13657 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 13663 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 13670 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 13689 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 13715 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 13727 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 13740 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 13747 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 13748 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 13750 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 13751 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 13757 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 13774 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 13801 | 61 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 13868 | 56 | — | 0230-area.js |
| syncAreaBox | 13925 | 8 | — | 0230-area.js |
| setAreaOpen | 13935 | 11 | — | 0230-area.js |
| revToggled | 13948 | 11 | — | 0230-area.js |
| revFailed | 13967 | 6 | — | 0230-area.js |
| revLit | 13973 | 1 | — | 0230-area.js |
| revTo3d | 13974 | 25 | — | 0230-area.js |
| revHint | 14001 | 5 | — | 0230-area.js |
| revReady | 14008 | 7 | — | 0230-area.js |
| buildShapes | 14019 | 27 | — | 0230-area.js |
| buildShapes2d | 14046 | 1 | — | 0230-area.js |
| drawShape2d | 14049 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14060 | 19 | — | 0230-area.js |
| areaG | 14079 | 1 | — | 0230-area.js |
| areaTyped | 14083 | 1 | — | 0230-area.js |
| areaPairChanged | 14084 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14151 | 16 | — | 0230-area.js |
| findCrossings | 14169 | 32 | — | 0230-area.js |
| niceNumber | 14203 | 14 | — | 0230-area.js |
| short | 14217 | 1 | — | 0230-area.js |
| numberPart | 14219 | 4 | — | 0230-area.js |
| splitRoots | 14224 | 8 | — | 0230-area.js |
| computeArea | 14235 | 9 | — | 0230-area.js |
| areaKey | 14245 | 4 | — | 0230-area.js |
| showAreaMode | 14249 | 7 | — | 0230-area.js |
| setAreaMode | 14256 | 11 | — | 0230-area.js |
| revealArea | 14268 | 9 | — | 0230-area.js |
| computeAreaOnly | 14278 | 72 | — | 0230-area.js |
| numberPartVec | 14350 | 1 | — | 0230-area.js |
| seriesY | 14353 | 11 | — | 0230-area.js |
| drawArea | 14364 | 88 | — | 0230-area.js |
| fmtK | 14453 | 5 | — | 0230-area.js |
| revState | 14459 | 4 | — | 0230-area.js |
| revUndoable | 14463 | 12 | — | 0230-area.js |
| revRestore | 14475 | 7 | — | 0230-area.js |
| revOpen | 14483 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 14502 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 14503 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 14505 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 14508 | 8 | — | 0240-solids-of-revolution.js |
| revAt | 14517 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 14520 | 8 | — | 0240-solids-of-revolution.js |
| revCuts | 14532 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 14566 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 14573 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 14581 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 14601 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 14611 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 14615 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 14670 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 14672 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 14810 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 14837 | 76 | — | 0240-solids-of-revolution.js |
| buildRevolution | 14916 | 139 | — | 0240-solids-of-revolution.js |
| revPappus | 15058 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15090 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15103 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15119 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15120 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15122 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15134 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15147 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15154 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15158 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15169 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 15375 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 15392 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 15558 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 15576 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 15579 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 15603 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 15623 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 15630 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 15655 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 15668 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 15734 | 111 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 15847 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 15882 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 15895 | 29 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 15924 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 15946 | 1 | — | 0260-volume.js |
| shapeTo3d | 15948 | 7 | — | 0260-volume.js |
| buildVolume3d | 15955 | 141 | — | 0260-volume.js |
| volumeAuto | 16098 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16110 | 5 | — | 0260-volume.js |
| drawSphere | 16117 | 25 | — | 0260-volume.js |
| clearVolume | 16143 | 8 | — | 0260-volume.js |
| setVolumeShade | 16153 | 14 | — | 0260-volume.js |
| solidNow | 16175 | 7 | — | 0260-volume.js |
| showSolidValues | 16182 | 17 | — | 0260-volume.js |
| solidRefresh | 16200 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16205 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16212 | 30 | — | 0260-volume.js |
| volumeSetup | 16243 | 10 | — | 0260-volume.js |
| realRegion | 16263 | 9 | — | 0260-volume.js |
| findRealRegion | 16272 | 58 | — | 0260-volume.js |
| signChanges | 16331 | 9 | — | 0260-volume.js |
| polar | 16340 | 1 | — | 0260-volume.js |
| regionExpr | 16343 | 6 | — | 0260-volume.js |
| regionNumeric | 16351 | 10 | — | 0260-volume.js |
| regionDigits | 16362 | 1 | — | 0260-volume.js |
| regionExact | 16368 | 1 | — | 0260-volume.js |
| regionIntegral | 16371 | 9 | — | 0260-volume.js |
| aboutValue | 16381 | 1 | — | 0260-volume.js |
| computeVolume | 16384 | 32 | — | 0260-volume.js |
| encOffer | 16419 | 9 | — | 0260-volume.js |
| computeSurface | 16430 | 64 | — | 0260-volume.js |
| encD | 16517 | 1 | — | 0260-volume.js |
| encGrid | 16519 | 5 | — | 0260-volume.js |
| encParts | 16525 | 22 | — | 0260-volume.js |
| encEdge | 16549 | 14 | — | 0260-volume.js |
| nearSimples | 16564 | 12 | — | 0260-volume.js |
| nearSimple | 16576 | 1 | — | 0260-volume.js |
| shiftSq | 16578 | 1 | — | 0260-volume.js |
| encValues | 16580 | 1 | — | 0260-volume.js |
| encRound | 16582 | 39 | — | 0260-volume.js |
| encRect | 16623 | 33 | — | 0260-volume.js |
| encSum | 16658 | 28 | — | 0260-volume.js |
| encNumeric | 16688 | 6 | — | 0260-volume.js |
| encText | 16695 | 12 | — | 0260-volume.js |
| encExpr | 16709 | 13 | — | 0260-volume.js |
| encIntegral | 16724 | 20 | — | 0260-volume.js |
| encRegion | 16747 | 34 | — | 0260-volume.js |
| computeEnclosed | 16782 | 72 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 16871 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 16872 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 16886 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 16903 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 16905 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17004 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17076 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17093 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17093 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17095 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17102 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17117 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17125 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17131 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17165 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17175 | 10 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17186 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17270 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 17276 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 17294 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 17367 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 17369 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 17378 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 17403 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 17434 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 17500 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 17520 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 17533 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 17544 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 17545 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 17551 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 17601 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 17602 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 17608 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 17632 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 17641 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 17672 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 17679 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 17682 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 17689 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 17707 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 17711 | 13 | — | 0290-3d-plot-1.js |
| viridis | 17726 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 17731 | 1 | — | 0290-3d-plot-1.js |
| build3d | 17732 | 174 | — | 0290-3d-plot-1.js |
| zRange3d | 17907 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 17920 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 17970 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 17978 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 17994 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18028 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18046 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18047 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18054 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18060 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18072 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18077 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18092 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18111 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18132 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18182 | 10 | — | 0290-3d-plot-1.js |
| labText | 18193 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18196 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18197 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18208 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18223 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18228 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18247 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 18262 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 18291 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 18293 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 18295 | 1 | — | 0290-3d-plot-1.js |
| digits | 18297 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 18307 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 18311 | 5 | — | 0290-3d-plot-1.js |
| digRound | 18318 | 29 | — | 0290-3d-plot-1.js |
| digText | 18348 | 8 | — | 0290-3d-plot-1.js |
| digPic | 18357 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 18359 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 18361 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 18365 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 18377 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 18457 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 18466 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 18482 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 18489 | 161 | — | 0290-3d-plot-1.js |
| legend3d | 18653 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 18680 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 18709 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 18730 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 18742 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 18755 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 18768 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 18828 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 18831 | 12 | — | 0290-3d-plot-1.js |
| specRims | 18860 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 18938 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 18969 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19011 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19057 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19064 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19070 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19079 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19084 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19090 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19091 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19092 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19096 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19097 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19098 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19106 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19158 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19182 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19239 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 19269 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 19300 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 19324 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 19331 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 19386 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 19393 | 177 | — | 0300-3d-plot-2.js |
| matLook | 19604 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 19623 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 19666 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 19669 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 19670 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 19672 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 19676 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 19682 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 19797 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 19845 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 19865 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20000 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20013 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20070 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20191 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 20356 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 20399 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 20599 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 20620 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 20622 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 20633 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 20652 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 20683 | 1 | — | 0310-3d-plot-3.js |
| pp | 20685 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 20688 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 20695 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 20705 | 5 | — | 0310-3d-plot-3.js |
| earClip | 20712 | 32 | — | 0310-3d-plot-3.js |
| revolve | 20750 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 20790 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 20798 | 5 | — | 0310-3d-plot-3.js |
| extrude | 20805 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 20835 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 20837 | 5 | — | 0310-3d-plot-3.js |
| headPts | 20844 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 20861 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 20875 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 20950 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21065 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21135 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21164 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21217 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21242 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 21301 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 21313 | 251 | — | 0310-3d-plot-3.js |
| modelData | 21565 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 21569 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 22352 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 22365 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 22386 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 22417 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 22637 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 22638 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 22640 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 22649 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 22650 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 22652 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 22655 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 22656 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 22662 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 22673 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 22674 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 22687 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 22720 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 22732 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 22752 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 22775 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 22799 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 22820 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 22835 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 22855 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 22880 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 22890 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 22913 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 22942 | 512 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 23464 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 23470 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 23472 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 23491 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 23549 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 23553 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 23559 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 23567 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 23579 | 193 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 23779 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 23782 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 23785 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 23786 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 23787 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 23813 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 23820 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 23832 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 23841 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 23861 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 23884 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 23890 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 23894 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 23913 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 23951 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 23995 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24029 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24031 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24032 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24038 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24040 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24052 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24065 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24077 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24088 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24107 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24120 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24142 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24149 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24161 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24166 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24211 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24239 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 24254 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 24291 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 24359 | 208 | — | 0370-volume-from-measured-values.js |
| showSphere | 24568 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 24593 | 14 | — | 0380-user-definitions.js |
| noteNames | 24608 | 10 | — | 0380-user-definitions.js |
| defineAgain | 24620 | 20 | — | 0380-user-definitions.js |
| openDefs | 24640 | 148 | — | 0380-user-definitions.js |
| updateVarsBtn | 24789 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 24797 | 15 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 24815 | 9 | — | 0390-exchange-rates.js |
| openRates | 24824 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 24858 | 1 | — | 0400-history-search-selection.js |
| openHistSearch | 24865 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 24876 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 24886 | 16 | — | 0400-history-search-selection.js |
| openHistSelect | 24921 | 15 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 24936 | 11 | histSel, selSeq | 0400-history-search-selection.js |
| toggleSelected | 24947 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 24958 | 10 | selLast | 0400-history-search-selection.js |
| updateSelected | 24968 | 33 | selSeq | 0400-history-search-selection.js |
| answerNumber | 25004 | 12 | — | 0400-history-search-selection.js |
| valueNumber | 25017 | 5 | — | 0400-history-search-selection.js |
| numbersOf | 25024 | 12 | — | 0400-history-search-selection.js |
| selMore | 25036 | 29 | — | 0400-history-search-selection.js |
| numbersTo | 25066 | 5 | — | 0400-history-search-selection.js |
| copySelected | 25071 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 25082 | 4 | — | 0400-history-search-selection.js |
| tableAnswer | 25086 | 10 | — | 0400-history-search-selection.js |
| tableExpr | 25099 | 5 | — | 0400-history-search-selection.js |
| copySelectedTable | 25104 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 25129 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 25154 | 12 | — | 0410-memory-keys.js |
| showMemory | 25166 | 4 | — | 0410-memory-keys.js |
| memOp | 25170 | 16 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statsWith | 25220 | 6 | — | 0420-what-is-new.js |
| NEWS | 25229 | 9 | — | 0420-what-is-new.js |
| tryTextbook | 25239 | 5 | — | 0420-what-is-new.js |
| closeNews | 25246 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 25247 | 20 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 25282 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 25305 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 25306 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 25309 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 25320 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 25322 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 25351 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 25361 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 25366 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 25375 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 25425 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 25427 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 25443 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 25452 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 25460 | 9 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 25472 | 9 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 25487 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 25494 | 14 | — | 0430-display-digits-per-screen.js |
| seenExact | 25510 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 25513 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 25519 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 25528 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 25538 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 25549 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 25572 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 25593 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 25594 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 25608 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 25614 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 25620 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 25635 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtNum | 25735 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 25763 | 4 | — | 0440-everyday-calculations.js |
| readBox | 25769 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 25778 | 4 | — | 0440-everyday-calculations.js |
| decOf | 25787 | 3 | — | 0440-everyday-calculations.js |
| decShown | 25792 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 25797 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 25798 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 25799 | 7 | — | 0440-everyday-calculations.js |
| numBox | 25808 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 25813 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 25824 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 25831 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 25855 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 25858 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 25875 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 25906 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 25911 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 25914 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 25917 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 25921 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 25932 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 25951 | 213 | — | 0440-everyday-calculations.js |
| showTable | 26166 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 26184 | 1 | — | 0440-everyday-calculations.js |
| csvText | 26186 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 26194 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 26197 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 26206 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 26213 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 26220 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 26248 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 26249 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 26253 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 26265 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 26279 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 26341 | 25 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 26370 | 69 | — | 0440-everyday-calculations.js |
| splitExact | 26447 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 26460 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 26493 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 26556 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 26558 | 30 | — | 0440-everyday-calculations.js |
| investLine | 26594 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 26601 | 1 | — | 0445-everyday-calculations-2.js |
| money | 26603 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 26604 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 26605 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 26607 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 26608 | 1 | — | 0445-everyday-calculations-2.js |
| boxDec | 26612 | 4 | — | 0445-everyday-calculations-2.js |
| decExpr | 26618 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 26622 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 26622 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 26624 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 26625 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 26626 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 26628 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 26630 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 26643 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 26649 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 26652 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 26653 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 26657 | 57 | — | 0445-everyday-calculations-2.js |
| buyLine | 26716 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 26726 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 26736 | 89 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 26831 | 72 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 26905 | 45 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 26952 | 70 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 27023 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 27063 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 27068 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 27074 | 51 | — | 0445-everyday-calculations-2.js |
| eraOf | 27129 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 27136 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 27138 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 27158 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 27159 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 27160 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 27162 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 27165 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 27166 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 27212 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 27227 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 27231 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 27237 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 27243 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 27289 | 1 | — | 0450-conversion.js |
| fuelFrom | 27290 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 27293 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 27312 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 27314 | 5 | — | 0460-statistics-1.js |
| statNum | 27320 | 12 | — | 0460-statistics-1.js |
| statNumAll | 27335 | 5 | — | 0460-statistics-1.js |
| statVal | 27344 | 4 | — | 0460-statistics-1.js |
| statPlain | 27355 | 16 | — | 0460-statistics-1.js |
| statTextTo | 27376 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 27388 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 27399 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 27412 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 27419 | 4 | — | 0460-statistics-1.js |
| statMedian | 27429 | 1 | — | 0460-statistics-1.js |
| statSum | 27433 | 5 | — | 0460-statistics-1.js |
| statOne | 27439 | 17 | — | 0460-statistics-1.js |
| allSame | 27459 | 1 | — | 0460-statistics-1.js |
| statLine | 27462 | 17 | — | 0460-statistics-1.js |
| statR2 | 27481 | 10 | — | 0460-statistics-1.js |
| statModels | 27492 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 27611 | 5 | — | 0460-statistics-1.js |
| noteExpand | 27621 | 14 | — | 0460-statistics-1.js |
| slipKey | 27663 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 27665 | 155 | — | 0460-statistics-1.js |
| importDecode | 27835 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 27852 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 27873 | 7 | — | 0460-statistics-1.js |
| importParse | 27881 | 33 | — | 0460-statistics-1.js |
| importFailText | 27914 | 9 | — | 0460-statistics-1.js |
| messageSheet | 27925 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 27940 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 28015 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 28040 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 28046 | 2 | — | 0460-statistics-1.js |
| noteWord | 28049 | 1 | — | 0460-statistics-1.js |
| noteUses | 28051 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 28060 | 646 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 28711 | 9 | — | 0460-statistics-1.js |
| DISTS | 28721 | 7 | — | 0460-statistics-1.js |
| distCheck | 28730 | 7 | — | 0460-statistics-1.js |
| distPdf | 28738 | 14 | — | 0460-statistics-1.js |
| distMoments | 28753 | 7 | — | 0470-statistics-2.js |
| distRange | 28760 | 8 | — | 0470-statistics-2.js |
| distExpr | 28774 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 28791 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 28834 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 28862 | 15 | — | 0470-statistics-2.js |
| niceTicks | 28878 | 8 | — | 0470-statistics-2.js |
| tickNum | 28886 | 1 | — | 0470-statistics-2.js |
| binStep | 28890 | 10 | — | 0470-statistics-2.js |
| statPoly | 28901 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 28922 | 1 | — | 0470-statistics-2.js |
| fitLocked | 28924 | 1 | — | 0470-statistics-2.js |
| openStatsTool | 28925 | 700 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 29625 | 157 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 29988 | 1 | — | 0480-tools-1.js |
| toolMatches | 29989 | 6 | — | 0480-tools-1.js |
| toolTexts | 30000 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 30013 | 1 | — | 0480-tools-1.js |
| loadIT0 | 30022 | 4 | — | 0480-tools-1.js |
| toolMoment | 30031 | 1 | — | 0480-tools-1.js |
| toolCopy | 30032 | 1 | — | 0480-tools-1.js |
| toolKeep | 30033 | 1 | — | 0480-tools-1.js |
| toolMemo | 30035 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 30036 | 1 | — | 0480-tools-1.js |
| itApi | 30037 | 8 | — | 0480-tools-1.js |
| loadCAD | 30046 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 30052 | 4 | — | 0480-tools-1.js |
| cadApi | 30056 | 12 | — | 0480-tools-1.js |
| openCAD | 30068 | 4 | — | 0480-tools-1.js |
| pickCad | 30074 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 30099 | 8 | — | 0480-tools-1.js |
| cadArrived | 30107 | 26 | cadSeq | 0480-tools-1.js |
| loadAR | 30134 | 1 | — | 0480-tools-1.js |
| loadAR0 | 30137 | 4 | — | 0480-tools-1.js |
| arApi | 30143 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 30150 | 3 | — | 0480-tools-1.js |
| loadTech | 30156 | 4 | — | 0480-tools-1.js |
| jsonOf | 30160 | 1 | — | 0480-tools-1.js |
| techApi | 30161 | 23 | — | 0480-tools-1.js |
| openTech | 30184 | 3 | — | 0480-tools-1.js |
| addToolLine | 30189 | 11 | histPinned | 0480-tools-1.js |
| openToolLine | 30200 | 1 | — | 0480-tools-1.js |
| itKindOf | 30205 | 10 | — | 0480-tools-1.js |
| itWork | 30215 | 4 | — | 0480-tools-1.js |
| itPreview | 30220 | 8 | itSeq | 0480-tools-1.js |
| itCommit | 30228 | 6 | — | 0480-tools-1.js |
| updateItBand | 30237 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 30253 | 3 | — | 0480-tools-1.js |
| useTool | 30256 | 11 | — | 0480-tools-1.js |
| toolRow | 30267 | 5 | — | 0480-tools-1.js |
| openTools | 30272 | 34 | — | 0480-tools-1.js |
| PH_CATS | 30315 | 2 | — | 0480-tools-1.js |
| PV | 30318 | 23 | — | 0480-tools-1.js |
| PHYS | 30343 | 144 | — | 0480-tools-1.js |
| sigDigits | 30488 | 8 | — | 0480-tools-1.js |
| sigRound | 30498 | 13 | — | 0480-tools-1.js |
| unitShow | 30512 | 1 | — | 0480-tools-1.js |
| supNum | 30513 | 1 | — | 0480-tools-1.js |
| unitDim | 30516 | 8 | — | 0480-tools-1.js |
| physValue | 30526 | 11 | — | 0480-tools-1.js |
| physParse | 30538 | 6 | — | 0480-tools-1.js |
| physSolve | 30545 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 30585 | 189 | — | 0480-tools-1.js |
| PR_UNITS | 30782 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 30783 | 1 | — | 0480-tools-1.js |
| prRng | 30786 | 5 | — | 0480-tools-1.js |
| prGcd | 30791 | 1 | — | 0480-tools-1.js |
| prQ | 30792 | 1 | — | 0480-tools-1.js |
| prQtext | 30793 | 1 | — | 0480-tools-1.js |
| prPoly | 30796 | 9 | — | 0480-tools-1.js |
| prMake | 30806 | 75 | — | 0480-tools-1.js |
| prSteps | 30882 | 1 | — | 0480-tools-1.js |
| prAsk | 30883 | 6 | — | 0480-tools-1.js |
| prAnswer | 30890 | 8 | — | 0480-tools-1.js |
| prParts | 30899 | 7 | — | 0480-tools-1.js |
| prJudge | 30907 | 23 | — | 0480-tools-1.js |
| prHint | 30931 | 11 | — | 0480-tools-1.js |
| prRedo | 30942 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 30943 | 1 | — | 0480-tools-1.js |
| prRedoDel | 30944 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 30948 | 2 | — | 0480-tools-1.js |
| prIsIT | 30950 | 1 | — | 0480-tools-1.js |
| prSub | 30951 | 1 | — | 0480-tools-1.js |
| prGroup4 | 30952 | 1 | — | 0480-tools-1.js |
| prMakeIT | 30953 | 76 | — | 0480-tools-1.js |
| prAskIT | 31029 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 31055 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 31067 | 18 | — | 0480-tools-1.js |
| prHintIT | 31086 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 31114 | 32 | — | 0480-tools-1.js |
| itGoName | 31262 | 6 | — | 0490-tools-2.js |
| itGo | 31268 | 4 | — | 0490-tools-2.js |
| itIndexInto | 31273 | 23 | — | 0490-tools-2.js |
| openITIndex | 31296 | 12 | — | 0490-tools-2.js |
| prPrintPage | 31310 | 13 | — | 0490-tools-2.js |
| prPrint | 31323 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 31333 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 31443 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 31527 | 1 | — | 0490-tools-2.js |
| cardOf | 31536 | 1 | — | 0490-tools-2.js |
| levelName | 31537 | 1 | — | 0490-tools-2.js |
| openLearn | 31538 | 29 | — | 0490-tools-2.js |
| cardGraph | 31568 | 34 | — | 0490-tools-2.js |
| cardExample | 31603 | 18 | — | 0490-tools-2.js |
| cardSection | 31621 | 1 | — | 0490-tools-2.js |
| openCard | 31623 | 34 | — | 0490-tools-2.js |
| autoArgs | 31658 | 10 | — | 0490-tools-2.js |
| openAutoCard | 31668 | 27 | — | 0490-tools-2.js |
| keyWhere | 31699 | 8 | — | 0490-tools-2.js |
| howShown | 31707 | 1 | — | 0490-tools-2.js |
| howGo | 31708 | 1 | — | 0490-tools-2.js |
| howRow | 31709 | 9 | — | 0490-tools-2.js |
| cardForLine | 31719 | 24 | — | 0490-tools-2.js |
| cardKeys | 31744 | 1 | — | 0490-tools-2.js |
| cardHow | 31749 | 7 | — | 0490-tools-2.js |
| lsE | 31757 | 1 | — | 0490-tools-2.js |
| lsS | 31758 | 1 | — | 0490-tools-2.js |
| lessonFill | 31769 | 10 | — | 0490-tools-2.js |
| prHow | 31780 | 1 | — | 0490-tools-2.js |
| unitSheet | 31783 | 10 | — | 0490-tools-2.js |
| newestLine | 31796 | 1 | — | 0490-tools-2.js |
| openToolId | 31797 | 1 | — | 0490-tools-2.js |
| open3dTry | 31798 | 7 | — | 0490-tools-2.js |
| needLine | 31805 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 31806 | 36 | — | 0490-tools-2.js |
| openAppCard | 31842 | 9 | — | 0490-tools-2.js |
| ownFormulas | 31861 | 4 | — | 0490-tools-2.js |
| openAreaTool | 31866 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 31874 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 31886 | 8 | — | 0500-lists.js |
| openLists | 31894 | 6 | — | 0500-lists.js |
| recalcWithDigits | 31904 | 38 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 31957 | 2 | — | 0510-result-actions.js |
| copyActs | 31959 | 1 | — | 0510-result-actions.js |
| valueSheet | 31960 | 6 | — | 0510-result-actions.js |
| resultSheet | 31968 | 12 | — | 0510-result-actions.js |
| shownToEngine | 31982 | 7 | — | 0510-result-actions.js |
| keepResult | 31994 | 43 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 32151 | 198 | S, lastSaved | 0520-settings.js |
| settingsChanged | 32349 | 31 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 32382 | 10 | — | 0520-settings.js |
| fitBar | 32396 | 8 | — | 0520-settings.js |
| setPrecisionNow | 32407 | 10 | — | 0520-settings.js |
| precisionSheet | 32418 | 14 | — | 0520-settings.js |
| cycle | 32432 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 32458 | 5 | — | 0530-about.js |
| shareApp | 32464 | 6 | — | 0530-about.js |
| sendFeedback | 32472 | 9 | — | 0530-about.js |
| openAbout | 32481 | 51 | — | 0530-about.js |
| loadLicenses | 32533 | 10 | — | 0530-about.js |
| openLicenses | 32543 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| proPrompt | 32576 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 32613 | 5 | — | 0540-pro.js |
| openTerms | 32621 | 1 | — | 0540-pro.js |
| cautionLine | 32627 | 4 | — | 0540-pro.js |
| joinSentences | 32632 | 4 | — | 0540-pro.js |
| PRO_FIXED | 32637 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 32649 | 1 | — | 0540-pro.js |
| PRO_LINE | 32651 | 24 | — | 0540-pro.js |
| PRO_INFO | 32676 | 32 | — | 0540-pro.js |
| proFeatures | 32712 | 7 | — | 0540-pro.js |
| proIco | 32742 | 6 | — | 0540-pro.js |
| freeFeatures | 32749 | 6 | — | 0540-pro.js |
| openPro | 32755 | 7 | — | 0540-pro.js |
| proStrip | 32766 | 18 | — | 0540-pro.js |
| fillPro | 32784 | 78 | — | 0540-pro.js |
| buyPro | 32862 | 4 | — | 0540-pro.js |
| restorePro | 32866 | 5 | — | 0540-pro.js |
| proChanged | 32872 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 32888 | 30 | — | 0550-export.js |
| plainNumber | 32919 | 5 | — | 0550-export.js |
| clearHistImport | 32932 | 4 | histImport | 0550-export.js |
| importHistory | 32936 | 6 | histImport | 0550-export.js |
| fitFormOk | 32956 | 1 | — | 0550-export.js |
| histArith | 32957 | 15 | — | 0550-export.js |
| histValueOk | 32972 | 1 | — | 0550-export.js |
| histDec | 32980 | 1 | — | 0550-export.js |
| histKindCell | 32986 | 1 | — | 0550-export.js |
| histSolFits | 32992 | 7 | — | 0550-export.js |
| histValueFits | 33002 | 13 | — | 0550-export.js |
| histToolFromFile | 33019 | 15 | — | 0550-export.js |
| histKeyExpr | 33035 | 1 | — | 0550-export.js |
| histFromComma | 33037 | 7 | — | 0550-export.js |
| histFromFile | 33048 | 6 | — | 0550-export.js |
| histExprFromFile | 33057 | 4 | — | 0550-export.js |
| histMinute | 33063 | 1 | — | 0550-export.js |
| histFileSame | 33076 | 21 | — | 0550-export.js |
| histAnswerKey | 33100 | 6 | — | 0550-export.js |
| histSameLine | 33106 | 7 | — | 0550-export.js |
| renumberRead | 33117 | 12 | histNo | 0550-export.js |
| histTimeFromFile | 33130 | 6 | — | 0550-export.js |
| parseHistoryFile | 33137 | 66 | — | 0550-export.js |
| histCsvKey | 33210 | 1 | — | 0550-export.js |
| readHistoryFile | 33219 | 66 | histPinned | 0550-export.js |
| historyFileText | 33289 | 1 | — | 0550-export.js |
| exportHistory | 33292 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 33323 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 33328 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 33336 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 33346 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 33352 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 33361 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 33379 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 33409 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 33432 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 33439 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 33474 | 7 | — | 0570-back-pause.js |
| resetKeys | 33485 | 14 | — | 0570-back-pause.js |
| resetSheet | 33499 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 33524 | 12 | — | 0570-back-pause.js |
| undoReady | 33538 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 33542 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 33544 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 33547 | 7 | — | 0570-back-pause.js |
| resetAll | 33554 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 33584 | 5 | — | 0570-back-pause.js |
| putBackDefs | 33590 | 10 | — | 0570-back-pause.js |
| resetUndo | 33600 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 33660 | 7 | — | 0570-back-pause.js |
| backupPartOf | 33669 | 9 | — | 0570-back-pause.js |
| plainObj | 33678 | 1 | — | 0570-back-pause.js |
| nameOk | 33680 | 1 | — | 0570-back-pause.js |
| textOk | 33681 | 1 | — | 0570-back-pause.js |
| defVarOk | 33682 | 1 | — | 0570-back-pause.js |
| defFuncOk | 33683 | 1 | — | 0570-back-pause.js |
| backupValue | 33685 | 38 | — | 0570-back-pause.js |
| backupCheck | 33726 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 33775 | 4 | — | 0570-back-pause.js |
| utf8Size | 33800 | 10 | — | 0570-back-pause.js |
| megabytes | 33810 | 1 | — | 0570-back-pause.js |
| groupedInt | 33811 | 1 | — | 0570-back-pause.js |
| backupOver | 33813 | 35 | — | 0570-back-pause.js |
| backupData | 33849 | 23 | — | 0570-back-pause.js |
| backupExport | 33872 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 33909 | 12 | — | 0570-back-pause.js |
| backupImportPick | 33923 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 33941 | 13 | — | 0570-back-pause.js |
| backupArrived | 33955 | 7 | — | 0570-back-pause.js |
| backupSheet | 33963 | 25 | sheetResolve | 0570-back-pause.js |
| backupApply | 33989 | 45 | — | 0570-back-pause.js |
| closeBackupTip | 34038 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 34039 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 34072 | 3 | — | 0580-boot.js |
| activeSkin | 34075 | 1 | — | 0580-boot.js |
| skinFace | 34077 | 6 | — | 0580-boot.js |
| openSettingAt | 34084 | 8 | — | 0580-boot.js |
| openThemes | 34093 | 5 | — | 0580-boot.js |
| closeSkinTip | 34103 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 34104 | 21 | skinTip | 0580-boot.js |
| tellBars | 34128 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 34138 | 7 | — | 0580-boot.js |
| addKeyHint | 34146 | 4 | — | 0580-boot.js |
| syncKeyHints | 34150 | 6 | — | 0580-boot.js |
| fitKeyHints | 34158 | 13 | — | 0580-boot.js |
| applyTheme | 34172 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 34203 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 34227 | 20 | — | 0580-boot.js |
| chooseLanguage | 34250 | 5 | — | 0580-boot.js |
| langAutoLabel | 34256 | 5 | — | 0580-boot.js |
| langAutoNote | 34261 | 1 | — | 0580-boot.js |
| setLanguage | 34262 | 25 | — | 0580-boot.js |
| boot | 34311 | 28 | — | 0580-boot.js |
| startupMark | 34344 | 8 | — | 0580-boot.js |
| startEngine | 34352 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
