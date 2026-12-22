# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,023、ページの関数の一番上の関数 1,575、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22384 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30149 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29191 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23757 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22128 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5058 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27054 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25178 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15951 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33582 | 202 | settings | 0520-settings.js |
| openPlot | 13120 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21214 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24396 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31858 | 191 | tools | 0480-tools-1.js |
| openWhole | 8671 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18537 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20208 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19299 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16174 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21006 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30886 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28792 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 10940 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25485 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31616 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16739 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15696 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15451 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13797 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20680 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11102 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27284 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10404 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25658 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7825 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25786 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29065 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 45 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11980 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35651 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5035 | 3 | 2 | commit, commitWork |
| stopping | 5035 | 3 | 2 | commit, commitWork |
| skinTip | 35716 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5035 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11442 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11980 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34398 | 1 | 2 | clearHistImport, importHistory |
| S | 690 | 79 | 1 | openSettings |
| NF | 761 | 46 | 1 | applyNumFmt |
| commaMode | 761 | 36 | 1 | applyNumFmt |
| engineReady | 3070 | 11 | 1 | startEngine |
| ansNos | 1401 | 8 | 1 | setAnsNos |
| PRO | 971 | 6 | 1 | proChanged |
| keysFolded | 2052 | 6 | 1 | foldKeys |
| dualKeys | 2008 | 5 | 1 | applyDualKeys |
| histTouching | 1535 | 4 | 1 | histTouchEnd |
| rpnKeys | 1961 | 4 | 1 | buildKeypad |
| digitsSeen | 26499 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33911 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1520 | 2 | 1 | showPreview |
| progEl | 2180 | 2 | 1 | progBand |
| previewTimer | 3070 | 2 | 1 | exprChanged |
| busyTimer | 5035 | 2 | 1 | commitWork |
| flashTimer | 5329 | 2 | 1 | flashRecorded |
| heldTimer | 340 | 1 | 1 | heldNote |
| fitScales | 644 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 310 | 1 | — | 0020-helpers.js |
| trf | 313 | 1 | — | 0020-helpers.js |
| debounce | 318 | 1 | — | 0020-helpers.js |
| vibrate | 319 | 1 | — | 0020-helpers.js |
| own | 323 | 1 | — | 0020-helpers.js |
| toast | 328 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 341 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 346 | 4 | — | 0020-helpers.js |
| copyText | 352 | 4 | — | 0020-helpers.js |
| openUrl | 356 | 4 | — | 0020-helpers.js |
| manualLang | 370 | 1 | — | 0020-helpers.js |
| manualUrl | 371 | 1 | — | 0020-helpers.js |
| manualPdf | 372 | 1 | — | 0020-helpers.js |
| loadManual | 373 | 11 | — | 0020-helpers.js |
| openManualWeb | 385 | 4 | — | 0020-helpers.js |
| openManual | 390 | 13 | — | 0020-helpers.js |
| renderManual | 403 | 32 | — | 0020-helpers.js |
| manualGo | 435 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 504 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 622 | 1 | — | 0040-settings.js |
| clampText | 623 | 1 | — | 0040-settings.js |
| textFactor | 624 | 1 | — | 0040-settings.js |
| textScale | 625 | 1 | — | 0040-settings.js |
| histScale | 626 | 1 | — | 0040-settings.js |
| wrapMode | 634 | 1 | — | 0040-settings.js |
| wrapChars | 635 | 1 | — | 0040-settings.js |
| applyWrap | 636 | 5 | — | 0040-settings.js |
| applyTextSize | 645 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 661 | 5 | refitT | 0040-settings.js |
| setTextFactor | 668 | 8 | — | 0040-settings.js |
| saveSettings | 723 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 743 | 4 | — | 0050-number-format.js |
| localeFormat | 750 | 11 | — | 0050-number-format.js |
| groupLike | 768 | 14 | — | 0050-number-format.js |
| applyNumFmt | 783 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 805 | 13 | — | 0050-number-format.js |
| isDigit | 818 | 1 | — | 0050-number-format.js |
| ungroupDots | 824 | 4 | — | 0050-number-format.js |
| toInternal | 828 | 10 | — | 0050-number-format.js |
| toDisplay | 839 | 8 | — | 0050-number-format.js |
| mathSource | 850 | 13 | — | 0050-number-format.js |
| commaMath | 864 | 17 | — | 0050-number-format.js |
| decSign | 882 | 1 | — | 0050-number-format.js |
| digitSpaces | 894 | 21 | — | 0050-number-format.js |
| groupedRun | 918 | 11 | — | 0050-number-format.js |
| formatProblem | 930 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 972 | 8 | — | 0060-pro.js |
| proOffered | 980 | 1 | — | 0060-pro.js |
| hasPro | 981 | 1 | — | 0060-pro.js |
| proGate | 1052 | 6 | — | 0060-pro.js |
| maxPrecision | 1058 | 1 | — | 0060-pro.js |
| try3dLeft | 1068 | 4 | — | 0060-pro.js |
| can3d | 1072 | 1 | — | 0060-pro.js |
| may3d | 1074 | 1 | — | 0060-pro.js |
| open3dOk | 1076 | 6 | — | 0060-pro.js |
| startTry3d | 1082 | 6 | — | 0060-pro.js |
| endTry3d | 1089 | 7 | — | 0060-pro.js |
| showTry3d | 1096 | 1 | — | 0060-pro.js |
| trycadLeft | 1101 | 1 | — | 0060-pro.js |
| trycadMark | 1105 | 1 | — | 0060-pro.js |
| trycadWasOn | 1106 | 1 | — | 0060-pro.js |
| cadOk | 1107 | 12 | — | 0060-pro.js |
| endTrycad | 1119 | 6 | — | 0060-pro.js |
| left3d | 1127 | 6 | — | 0060-pro.js |
| reviewApi | 1157 | 4 | — | 0060-pro.js |
| reviewRec | 1161 | 1 | — | 0060-pro.js |
| installTime | 1169 | 6 | — | 0060-pro.js |
| reviewWhy | 1176 | 22 | — | 0060-pro.js |
| reviewMoment | 1199 | 6 | — | 0060-pro.js |
| askReview | 1205 | 6 | — | 0060-pro.js |
| reviewNote | 1211 | 1 | — | 0060-pro.js |
| noteUse | 1217 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1222 | 9 | — | 0060-pro.js |
| reviewDone | 1232 | 7 | — | 0060-pro.js |
| decimalsOnly | 1246 | 1 | — | 0060-pro.js |
| optsFor | 1247 | 4 | — | 0060-pro.js |
| addNotes | 1254 | 4 | — | 0060-pro.js |
| exactBeside | 1261 | 4 | — | 0060-pro.js |
| plainerForms | 1265 | 16 | — | 0060-pro.js |
| engineOpts | 1281 | 7 | — | 0060-pro.js |
| timeLimit | 1291 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1309 | 14 | — | 0070-history.js |
| histLineCheck | 1349 | 16 | — | 0070-history.js |
| validAnsNo | 1365 | 1 | — | 0070-history.js |
| histNoOf | 1383 | 1 | — | 0070-history.js |
| numberLines | 1386 | 6 | histNo | 0070-history.js |
| ansSkip | 1400 | 1 | — | 0070-history.js |
| setAnsNos | 1409 | 4 | ansNos | 0070-history.js |
| ansOf | 1415 | 13 | — | 0070-history.js |
| ansFollowHistory | 1430 | 12 | — | 0070-history.js |
| ansNowIndex | 1443 | 6 | — | 0070-history.js |
| toAsk | 1464 | 1 | — | 0070-history.js |
| askUses | 1465 | 16 | — | 0070-history.js |
| saveHistoryNow | 1482 | 1 | — | 0070-history.js |
| trimHistory | 1485 | 6 | — | 0070-history.js |
| clip | 1497 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1546 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1552 | 1 | — | 0080-elements-1.js |
| histUser | 1553 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1554 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1580 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1595 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1606 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1628 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1634 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1653 | 1 | — | 0080-elements-1.js |
| pinchApply | 1656 | 9 | — | 0080-elements-1.js |
| freezeLong | 1669 | 9 | — | 0080-elements-1.js |
| thawLong | 1678 | 1 | — | 0080-elements-1.js |
| bindPinch | 1679 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1789 | 1 | — | 0080-elements-1.js |
| makeKey | 1828 | 44 | — | 0080-elements-1.js |
| bindPress | 1875 | 26 | — | 0080-elements-1.js |
| openVarPop | 1904 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1918 | 1 | — | 0080-elements-1.js |
| symPage | 1922 | 22 | — | 0080-elements-1.js |
| symFields | 1945 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1962 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2010 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2033 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2034 | 12 | — | 0080-elements-1.js |
| foldKeys | 2053 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2069 | 35 | — | 0080-elements-1.js |
| setPage | 2104 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2117 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2130 | 9 | — | 0080-elements-1.js |
| progOn | 2150 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2151 | 4 | — | 0080-elements-1.js |
| progType | 2156 | 7 | — | 0080-elements-1.js |
| progInt | 2164 | 5 | — | 0080-elements-1.js |
| progParts | 2169 | 11 | — | 0080-elements-1.js |
| progBand | 2181 | 10 | progEl | 0080-elements-1.js |
| progSave | 2191 | 1 | — | 0080-elements-1.js |
| rpnClean | 2207 | 9 | — | 0080-elements-1.js |
| rpnItem | 2217 | 8 | — | 0080-elements-1.js |
| rpnLine | 2226 | 1 | — | 0080-elements-1.js |
| rpnFill | 2228 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2235 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2242 | 1 | — | 0080-elements-1.js |
| rpnSave | 2244 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2245 | 1 | — | 0080-elements-1.js |
| rpnKey | 2249 | 7 | — | 0080-elements-1.js |
| rpnArg | 2259 | 14 | — | 0080-elements-1.js |
| rpnWork | 2276 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2286 | 1 | — | 0080-elements-1.js |
| rpnTake | 2287 | 15 | — | 0080-elements-1.js |
| rpnOp | 2302 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2327 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2338 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2349 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2355 | 7 | — | 0080-elements-1.js |
| rpnShown | 2366 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2379 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2410 | 6 | — | 0080-elements-1.js |
| progRefresh | 2417 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2422 | 37 | — | 0080-elements-1.js |
| offerUndo | 2468 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2473 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2491 | 8 | — | 0080-elements-1.js |
| tgt | 2503 | 1 | — | 0080-elements-1.js |
| targetChanged | 2504 | 1 | — | 0080-elements-1.js |
| boxSelected | 2506 | 1 | — | 0080-elements-1.js |
| insert | 2507 | 32 | — | 0080-elements-1.js |
| naturalKey | 2544 | 17 | — | 0080-elements-1.js |
| naturalMove | 2563 | 11 | — | 0080-elements-1.js |
| mlOn | 2581 | 1 | — | 0080-elements-1.js |
| mlLoad | 2582 | 10 | — | 0080-elements-1.js |
| mlSetup | 2593 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2622 | 1 | — | 0080-elements-1.js |
| mlFromField | 2625 | 12 | — | 0080-elements-1.js |
| mlChanged | 2638 | 12 | — | 0080-elements-1.js |
| mlTidy | 2653 | 5 | — | 0080-elements-1.js |
| mlWords | 2659 | 5 | — | 0080-elements-1.js |
| mlTeX | 2669 | 15 | — | 0080-elements-1.js |
| mlInsert | 2685 | 11 | — | 0080-elements-1.js |
| mlAction | 2697 | 9 | — | 0080-elements-1.js |
| action | 2706 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2796 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2914 | 14 | — | 0080-elements-1.js |
| autosize | 2928 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2950 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2957 | 15 | — | 0080-elements-1.js |
| revealX | 2972 | 15 | — | 0080-elements-1.js |
| focusExpr | 2987 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3005 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3037 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3053 | 7 | — | 0090-elements-2.js |
| normalizeField | 3060 | 7 | — | 0090-elements-2.js |
| noteField | 3077 | 9 | — | 0090-elements-2.js |
| stepField | 3086 | 13 | — | 0090-elements-2.js |
| syncTyping | 3101 | 1 | — | 0090-elements-2.js |
| exprChanged | 3102 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3123 | 1 | — | 0090-elements-2.js |
| updateMathView | 3127 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3157 | 8 | — | 0090-elements-2.js |
| mathMarks | 3168 | 9 | — | 0090-elements-2.js |
| naturalSource | 3180 | 8 | — | 0090-elements-2.js |
| revealAt | 3188 | 10 | — | 0090-elements-2.js |
| revealIn | 3199 | 5 | — | 0090-elements-2.js |
| inputNotes | 3236 | 80 | — | 0090-elements-2.js |
| withNotes | 3317 | 10 | — | 0090-elements-2.js |
| previewFor | 3329 | 25 | — | 0090-elements-2.js |
| previewAnswer | 3355 | 9 | — | 0090-elements-2.js |
| runPreview | 3364 | 29 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3399 | 16 | — | 0090-elements-2.js |
| shownText | 3416 | 6 | — | 0090-elements-2.js |
| displayResult | 3422 | 6 | — | 0090-elements-2.js |
| copyResultText | 3430 | 5 | — | 0090-elements-2.js |
| latexOf | 3438 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3472 | 20 | — | 0090-elements-2.js |
| ungroupText | 3494 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3500 | 4 | — | 0090-elements-2.js |
| resultText | 3504 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3515 | 40 | — | 0090-elements-2.js |
| supText | 3568 | 1 | — | 0090-elements-2.js |
| topApprox | 3570 | 13 | — | 0090-elements-2.js |
| resultLines | 3584 | 7 | — | 0090-elements-2.js |
| hasUnits | 3592 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3597 | 7 | — | 0090-elements-2.js |
| numberNodes | 3607 | 41 | — | 0090-elements-2.js |
| plainInto | 3649 | 13 | — | 0090-elements-2.js |
| groupText | 3668 | 14 | — | 0090-elements-2.js |
| mathWords | 3686 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3750 | 8 | — | 0090-elements-2.js |
| mjLoad | 3764 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3784 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3821 | 7 | — | 0090-elements-2.js |
| showResult | 3828 | 20 | — | 0090-elements-2.js |
| fitLines | 3850 | 27 | — | 0090-elements-2.js |
| mathResult | 3883 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4023 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4024 | 6 | — | 0090-elements-2.js |
| endsOpen | 4031 | 1 | — | 0090-elements-2.js |
| localMessage | 4032 | 13 | — | 0090-elements-2.js |
| sayable | 4053 | 1 | — | 0090-elements-2.js |
| POLE | 4054 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4055 | 1 | — | 0090-elements-2.js |
| typedCall | 4057 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4068 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4081 | 1 | — | 0100-giac-1.js |
| casKind | 4082 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4101 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4113 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4123 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4133 | 10 | — | 0100-giac-1.js |
| casHint | 4144 | 13 | — | 0100-giac-1.js |
| casLoad | 4160 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4164 | 9 | — | 0100-giac-1.js |
| casFailText | 4175 | 1 | — | 0100-giac-1.js |
| casPlain | 4182 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4183 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4188 | 6 | — | 0100-giac-1.js |
| casSame | 4196 | 5 | — | 0100-giac-1.js |
| casNum | 4217 | 6 | — | 0100-giac-1.js |
| casClose | 4225 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4230 | 1 | — | 0100-giac-1.js |
| listOf | 4231 | 1 | — | 0100-giac-1.js |
| casCheck | 4232 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4340 | 5 | — | 0100-giac-1.js |
| casDefinite | 4350 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4402 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4434 | 23 | — | 0100-giac-1.js |
| topSplit | 4458 | 9 | — | 0100-giac-1.js |
| casAngled | 4473 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4479 | 12 | — | 0100-giac-1.js |
| casTry | 4491 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4626 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4645 | 65 | — | 0100-giac-1.js |
| topArgs | 4711 | 10 | — | 0100-giac-1.js |
| engineForm | 4725 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4726 | 77 | — | 0100-giac-1.js |
| exactAgain | 4814 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4825 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4862 | 15 | — | 0100-giac-1.js |
| quantityName | 4877 | 1 | — | 0100-giac-1.js |
| dimText | 4879 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4891 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4896 | 25 | — | 0100-giac-1.js |
| showPreview | 4929 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4941 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4942 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4943 | 36 | — | 0100-giac-1.js |
| inchHint | 4982 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4993 | 1 | — | 0100-giac-1.js |
| symbolNote | 4996 | 20 | — | 0100-giac-1.js |
| inchNote | 5016 | 11 | — | 0100-giac-1.js |
| cutMessage | 5028 | 6 | — | 0100-giac-1.js |
| commit | 5046 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5058 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5323 | 1 | — | 0100-giac-1.js |
| keptStale | 5324 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5326 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5330 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5337 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5381 | 19 | — | 0100-giac-1.js |
| releaseKept | 5402 | 31 | kept | 0100-giac-1.js |
| keptCut | 5438 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5486 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5509 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5519 | 16 | — | 0100-giac-1.js |
| definitionMade | 5535 | 27 | — | 0100-giac-1.js |
| setInput | 5562 | 8 | — | 0100-giac-1.js |
| hasAns | 5576 | 1 | — | 0110-giac-2.js |
| ansResolved | 5577 | 13 | — | 0110-giac-2.js |
| ansAgain | 5595 | 22 | ansLater | 0110-giac-2.js |
| announce | 5640 | 7 | — | 0110-giac-2.js |
| formBoxes | 5673 | 1 | — | 0110-giac-2.js |
| cfRow | 5675 | 1 | — | 0110-giac-2.js |
| cfCol | 5676 | 1 | — | 0110-giac-2.js |
| cfOp | 5677 | 1 | — | 0110-giac-2.js |
| cfBig | 5678 | 1 | — | 0110-giac-2.js |
| cfT | 5679 | 1 | — | 0110-giac-2.js |
| cfLbl | 5680 | 1 | — | 0110-giac-2.js |
| textWidth | 5780 | 1 | — | 0110-giac-2.js |
| cfTeX | 5782 | 1 | — | 0110-giac-2.js |
| renderTeX | 5783 | 4 | — | 0110-giac-2.js |
| scanBox | 5791 | 11 | — | 0110-giac-2.js |
| boxText | 5803 | 5 | — | 0110-giac-2.js |
| isName | 5808 | 1 | — | 0110-giac-2.js |
| asUnknown | 5811 | 5 | — | 0110-giac-2.js |
| formUnknown | 5819 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5821 | 9 | — | 0110-giac-2.js |
| formVar | 5831 | 5 | — | 0110-giac-2.js |
| formValue | 5836 | 10 | — | 0110-giac-2.js |
| eqNames | 5847 | 4 | — | 0110-giac-2.js |
| countEq | 5851 | 1 | — | 0110-giac-2.js |
| formProblems | 5853 | 36 | — | 0110-giac-2.js |
| formMissing | 5890 | 9 | — | 0110-giac-2.js |
| openForm | 5900 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6021 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6083 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6107 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6157 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6161 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6196 | 7 | — | 0110-giac-2.js |
| showCellPos | 6203 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6208 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6236 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6246 | 1 | — | 0110-giac-2.js |
| buildEquations | 6247 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6281 | 2 | — | 0110-giac-2.js |
| removeEquation | 6283 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6294 | 6 | — | 0110-giac-2.js |
| eqSide | 6301 | 5 | — | 0110-giac-2.js |
| solveExpr | 6306 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6320 | 4 | — | 0110-giac-2.js |
| closeForm | 6324 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6336 | 4 | — | 0110-giac-2.js |
| focusBox | 6343 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6352 | 11 | — | 0110-giac-2.js |
| formEnter | 6366 | 17 | — | 0110-giac-2.js |
| formChanged | 6383 | 63 | — | 0110-giac-2.js |
| revealResult | 6450 | 14 | — | 0110-giac-2.js |
| formInsert | 6465 | 17 | — | 0110-giac-2.js |
| formCalculate | 6482 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6515 | 8 | — | 0110-giac-2.js |
| formRestore | 6523 | 8 | — | 0110-giac-2.js |
| formRemember | 6532 | 19 | — | 0110-giac-2.js |
| keepDraft | 6554 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6559 | 5 | — | 0110-giac-2.js |
| formStep | 6565 | 14 | — | 0110-giac-2.js |
| formClear | 6579 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6590 | 23 | — | 0110-giac-2.js |
| matrixCells | 6614 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6624 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6637 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6654 | 11 | — | 0110-giac-2.js |
| pasteValue | 6667 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6675 | 10 | — | 0110-giac-2.js |
| pastedValues | 6686 | 12 | — | 0110-giac-2.js |
| pasteText | 6700 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6706 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6773 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6782 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6811 | 27 | — | 0110-giac-2.js |
| parseBlock | 6838 | 17 | — | 0110-giac-2.js |
| formPaste | 6855 | 42 | — | 0110-giac-2.js |
| splitTop | 6899 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6910 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6953 | 8 | — | 0110-giac-2.js |
| hasX | 6967 | 1 | — | 0110-giac-2.js |
| hasVar | 6968 | 1 | — | 0110-giac-2.js |
| r6 | 6969 | 1 | — | 0110-giac-2.js |
| eqVars | 6970 | 4 | — | 0110-giac-2.js |
| formGraphable | 6974 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6994 | 11 | — | 0110-giac-2.js |
| around | 7005 | 1 | — | 0110-giac-2.js |
| pairText | 7006 | 1 | — | 0110-giac-2.js |
| formGraph | 7007 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7091 | 11 | — | 0120-giac-3.js |
| plotSystem | 7103 | 15 | — | 0120-giac-3.js |
| matrixRows | 7129 | 15 | — | 0120-giac-3.js |
| graphRoute | 7144 | 32 | — | 0120-giac-3.js |
| graphOf | 7176 | 23 | — | 0120-giac-3.js |
| graphLabel | 7200 | 2 | — | 0120-giac-3.js |
| plottable | 7207 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7216 | 1 | — | 0120-giac-3.js |
| beforeClose | 7218 | 4 | — | 0120-giac-3.js |
| selectBox | 7224 | 17 | — | 0120-giac-3.js |
| firstPart | 7243 | 5 | — | 0120-giac-3.js |
| referenceParts | 7261 | 1 | — | 0120-giac-3.js |
| referenceText | 7262 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7263 | 1 | — | 0120-giac-3.js |
| lineRefs | 7265 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7266 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7288 | 16 | — | 0120-giac-3.js |
| rowValue | 7309 | 7 | — | 0120-giac-3.js |
| insertText | 7319 | 7 | — | 0120-giac-3.js |
| wrapValue | 7326 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7340 | 7 | — | 0120-giac-3.js |
| roundHowText | 7348 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7354 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7379 | 4 | — | 0120-giac-3.js |
| halfUlp | 7384 | 5 | — | 0120-giac-3.js |
| keptValue | 7396 | 7 | — | 0120-giac-3.js |
| applyUnc | 7405 | 10 | — | 0120-giac-3.js |
| settlePM | 7419 | 1 | — | 0120-giac-3.js |
| settleUnc | 7424 | 21 | — | 0120-giac-3.js |
| pmRight | 7463 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7464 | 1 | — | 0120-giac-3.js |
| lossKind | 7465 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7480 | 1 | — | 0120-giac-3.js |
| lossFound | 7483 | 17 | — | 0120-giac-3.js |
| settleLoss | 7502 | 31 | — | 0120-giac-3.js |
| lossPreview | 7535 | 6 | — | 0120-giac-3.js |
| decParts | 7543 | 6 | — | 0120-giac-3.js |
| sigDigits | 7550 | 1 | — | 0120-giac-3.js |
| roundSig | 7552 | 12 | — | 0120-giac-3.js |
| decAgree | 7565 | 7 | — | 0120-giac-3.js |
| curPrecision | 7573 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7577 | 1 | — | 0120-giac-3.js |
| ansBack | 7593 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7612 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7615 | 1 | — | 0120-giac-3.js |
| bigTried | 7616 | 1 | — | 0120-giac-3.js |
| hpGet | 7617 | 1 | — | 0120-giac-3.js |
| selUnc | 7621 | 5 | — | 0120-giac-3.js |
| lineUsable | 7627 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7629 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7633 | 5 | — | 0120-giac-3.js |
| refApprox | 7639 | 10 | — | 0120-giac-3.js |
| refineRefs | 7653 | 30 | — | 0120-giac-3.js |
| lineAgain | 7688 | 1 | — | 0120-giac-3.js |
| bigExact | 7689 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7731 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7743 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7749 | 4 | — | 0120-giac-3.js |
| insertResult | 7754 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7792 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7801 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7803 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7809 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7810 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7818 | 1 | — | 0120-giac-3.js |
| renderHistory | 7826 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7865 | 4 | — | 0120-giac-3.js |
| drawOlder | 7869 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7884 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7888 | 12 | — | 0120-giac-3.js |
| historyItem | 7901 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7964 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7990 | 16 | — | 0120-giac-3.js |
| oneItems | 8011 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8012 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8013 | 11 | — | 0120-giac-3.js |
| oneLines | 8024 | 14 | — | 0120-giac-3.js |
| edgeFade | 8040 | 6 | — | 0120-giac-3.js |
| fadeSel | 8050 | 1 | — | 0120-giac-3.js |
| fadesIn | 8051 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8064 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8073 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8099 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8150 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8151 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8159 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8193 | 89 | — | 0120-giac-3.js |
| functionOfX | 8285 | 8 | — | 0120-giac-3.js |
| outerParens | 8294 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8313 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8372 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8382 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8392 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8405 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8409 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8421 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8432 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8435 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8455 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8461 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8462 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8469 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8496 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8516 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8629 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8671 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8860 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8925 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8957 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8977 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10089 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10101 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10124 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10127 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10131 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10148 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10149 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10161 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10172 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10234 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10273 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10388 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10430 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10437 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10438 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10451 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10452 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10453 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10459 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10485 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10493 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10559 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10601 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10610 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10619 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10628 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10638 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10652 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10668 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10673 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10685 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10686 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10687 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10689 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10692 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 10699 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 10711 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 10712 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 10714 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 10723 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10726 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10737 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10738 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10755 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10770 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10771 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10773 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10820 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10838 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 10846 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 10867 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10868 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10879 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10892 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10926 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10940 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11094 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11103 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11121 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11130 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11151 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11157 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11178 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11184 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11194 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11209 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11241 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11246 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11285 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11304 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11348 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11415 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11423 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11443 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11448 | 14 | — | 0160-examples.js |
| runStarter | 11462 | 6 | nextOpts | 0160-examples.js |
| useExample | 11610 | 5 | — | 0160-examples.js |
| openExamples | 11615 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11649 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11684 | 7 | — | 0170-catalogs.js |
| catName | 11728 | 1 | — | 0170-catalogs.js |
| openCatalog | 11847 | 73 | — | 0170-catalogs.js |
| catalogRow | 11920 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11953 | 11 | — | 0170-catalogs.js |
| useItem | 11964 | 5 | — | 0170-catalogs.js |
| unitText | 12006 | 5 | — | 0170-catalogs.js |
| loadSugData | 12011 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12018 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12046 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12062 | 15 | — | 0170-catalogs.js |
| unitsIn | 12079 | 14 | — | 0170-catalogs.js |
| unitNote | 12093 | 1 | — | 0170-catalogs.js |
| conversionChips | 12095 | 13 | — | 0170-catalogs.js |
| nameChips | 12110 | 40 | — | 0170-catalogs.js |
| unitCategory | 12151 | 4 | — | 0170-catalogs.js |
| showSuggest | 12155 | 11 | — | 0170-catalogs.js |
| applySuggest | 12167 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12188 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12228 | 62 | — | 0170-catalogs.js |
| argContext | 12295 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12313 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12348 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12376 | 1 | — | 0180-plot.js |
| topParts | 12378 | 12 | — | 0180-plot.js |
| topEquals | 12391 | 9 | — | 0180-plot.js |
| lineItems | 12403 | 28 | — | 0180-plot.js |
| equal2dKey | 12435 | 1 | — | 0180-plot.js |
| equal2dFor | 12436 | 9 | — | 0180-plot.js |
| plotItems | 12445 | 7 | — | 0180-plot.js |
| itemDefines | 12455 | 1 | — | 0180-plot.js |
| boxKind | 12469 | 1 | — | 0180-plot.js |
| tRange | 12471 | 1 | — | 0180-plot.js |
| sampleCurve | 12473 | 27 | — | 0180-plot.js |
| marchCells | 12502 | 48 | — | 0180-plot.js |
| gridAxis | 12550 | 1 | — | 0180-plot.js |
| computeImplicit | 12552 | 50 | — | 0180-plot.js |
| implicitWindow | 12603 | 8 | — | 0180-plot.js |
| shownExpr | 12614 | 1 | — | 0180-plot.js |
| setItems | 12615 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12655 | 1 | — | 0190-sliders.js |
| sliderLetters | 12657 | 13 | — | 0190-sliders.js |
| withSliders | 12671 | 4 | — | 0190-sliders.js |
| sliderOf | 12678 | 9 | — | 0190-sliders.js |
| sliderSet | 12687 | 5 | — | 0190-sliders.js |
| sliderNum | 12693 | 5 | — | 0190-sliders.js |
| sliderValues | 12698 | 5 | — | 0190-sliders.js |
| sliderShown | 12703 | 1 | — | 0190-sliders.js |
| sliderBox | 12706 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12832 | 22 | — | 0190-sliders.js |
| sliderGif | 12856 | 39 | — | 0190-sliders.js |
| frameWithBand | 12896 | 12 | — | 0190-sliders.js |
| closedCurve | 12910 | 6 | — | 0190-sliders.js |
| selfCrossings | 12922 | 35 | — | 0190-sliders.js |
| crossesItself | 12957 | 38 | — | 0190-sliders.js |
| overlapShare | 12998 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13034 | 1 | — | 0190-sliders.js |
| curveValue | 13035 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 13049 | 23 | — | 0190-sliders.js |
| computeCurves | 13072 | 9 | — | 0190-sliders.js |
| curvesBox | 13082 | 8 | — | 0190-sliders.js |
| drawCurves | 13090 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13110 | 10 | — | 0190-sliders.js |
| openPlot | 13120 | 197 | — | 0190-sliders.js |
| openPlotWith | 13325 | 30 | — | 0190-sliders.js |
| askEngine | 13361 | 4 | — | 0190-sliders.js |
| numValue | 13369 | 4 | — | 0190-sliders.js |
| exactText | 13374 | 4 | — | 0190-sliders.js |
| applyPending | 13379 | 45 | — | 0190-sliders.js |
| compute | 13424 | 92 | — | 0190-sliders.js |
| autoView | 13516 | 50 | — | 0190-sliders.js |
| ctlRoom | 13567 | 4 | — | 0190-sliders.js |
| withoutRoom | 13572 | 5 | — | 0190-sliders.js |
| gifRoom | 13578 | 5 | — | 0190-sliders.js |
| niceStep | 13583 | 6 | — | 0190-sliders.js |
| engineNum | 13590 | 3 | — | 0190-sliders.js |
| fmt | 13594 | 7 | — | 0190-sliders.js |
| gridValues | 13603 | 8 | — | 0190-sliders.js |
| viewOk | 13612 | 4 | — | 0190-sliders.js |
| draw | 13616 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13727 | 27 | — | 0190-sliders.js |
| shortValue | 13756 | 10 | — | 0190-sliders.js |
| zoom | 13766 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13797 | 134 | — | 0190-sliders.js |
| showPoint | 13931 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13957 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14006 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14007 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14012 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14028 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14032 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14033 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14048 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14075 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14085 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14106 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14158 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14162 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14163 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14165 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14174 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14185 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14196 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14207 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14231 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14244 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14265 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14272 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14279 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14298 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14316 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14318 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14331 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14358 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14360 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14365 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14378 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14386 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14388 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14407 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14430 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14436 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14443 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14462 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14488 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14500 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14513 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14520 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14521 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14523 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14524 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14530 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14547 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14574 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14642 | 56 | — | 0230-area.js |
| syncAreaBox | 14699 | 8 | — | 0230-area.js |
| setAreaOpen | 14709 | 11 | — | 0230-area.js |
| revToggled | 14722 | 11 | — | 0230-area.js |
| revFailed | 14741 | 6 | — | 0230-area.js |
| revLit | 14747 | 1 | — | 0230-area.js |
| revTo3d | 14748 | 25 | — | 0230-area.js |
| revHint | 14775 | 5 | — | 0230-area.js |
| revReady | 14782 | 7 | — | 0230-area.js |
| buildShapes | 14793 | 27 | — | 0230-area.js |
| buildShapes2d | 14820 | 1 | — | 0230-area.js |
| drawShape2d | 14823 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14834 | 19 | — | 0230-area.js |
| areaG | 14853 | 1 | — | 0230-area.js |
| areaTyped | 14857 | 1 | — | 0230-area.js |
| areaPairChanged | 14858 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14925 | 16 | — | 0230-area.js |
| findCrossings | 14943 | 32 | — | 0230-area.js |
| niceNumber | 14977 | 14 | — | 0230-area.js |
| short | 14991 | 1 | — | 0230-area.js |
| numberPart | 14993 | 4 | — | 0230-area.js |
| splitRoots | 14998 | 8 | — | 0230-area.js |
| computeArea | 15009 | 10 | — | 0230-area.js |
| areaKey | 15020 | 4 | — | 0230-area.js |
| showAreaMode | 15024 | 7 | — | 0230-area.js |
| setAreaMode | 15031 | 11 | — | 0230-area.js |
| revealArea | 15043 | 9 | — | 0230-area.js |
| computeAreaOnly | 15053 | 72 | — | 0230-area.js |
| numberPartVec | 15125 | 1 | — | 0230-area.js |
| seriesY | 15128 | 11 | — | 0230-area.js |
| drawArea | 15139 | 88 | — | 0230-area.js |
| fmtK | 15228 | 5 | — | 0230-area.js |
| revState | 15234 | 4 | — | 0230-area.js |
| revUndoable | 15238 | 12 | — | 0230-area.js |
| revRestore | 15250 | 7 | — | 0230-area.js |
| revOpen | 15258 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15277 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15278 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15280 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15285 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15295 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15298 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15311 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15345 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15352 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15360 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15380 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15390 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15394 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15449 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15451 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15589 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15616 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15696 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15840 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15872 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15885 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15901 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15902 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15904 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15916 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15929 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15936 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15940 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15951 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16157 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16174 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16340 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16358 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16361 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16385 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16405 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16412 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16437 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16450 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16516 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16630 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16665 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16678 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16708 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16730 | 1 | — | 0260-volume.js |
| shapeTo3d | 16732 | 7 | — | 0260-volume.js |
| buildVolume3d | 16739 | 143 | — | 0260-volume.js |
| volumeAuto | 16884 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16896 | 6 | — | 0260-volume.js |
| drawSphere | 16904 | 25 | — | 0260-volume.js |
| clearVolume | 16930 | 8 | — | 0260-volume.js |
| setVolumeShade | 16940 | 15 | — | 0260-volume.js |
| solidNow | 16963 | 7 | — | 0260-volume.js |
| showSolidValues | 16970 | 17 | — | 0260-volume.js |
| solidRefresh | 16988 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16993 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17000 | 30 | — | 0260-volume.js |
| volumeSetup | 17031 | 10 | — | 0260-volume.js |
| realRegion | 17051 | 9 | — | 0260-volume.js |
| findRealRegion | 17060 | 58 | — | 0260-volume.js |
| signChanges | 17119 | 9 | — | 0260-volume.js |
| polar | 17128 | 1 | — | 0260-volume.js |
| regionExpr | 17131 | 6 | — | 0260-volume.js |
| regionNumeric | 17139 | 10 | — | 0260-volume.js |
| regionDigits | 17150 | 1 | — | 0260-volume.js |
| regionExact | 17156 | 1 | — | 0260-volume.js |
| regionIntegral | 17159 | 9 | — | 0260-volume.js |
| aboutValue | 17169 | 1 | — | 0260-volume.js |
| computeVolume | 17172 | 32 | — | 0260-volume.js |
| encOffer | 17207 | 9 | — | 0260-volume.js |
| computeSurface | 17218 | 64 | — | 0260-volume.js |
| encD | 17305 | 1 | — | 0260-volume.js |
| encGrid | 17307 | 5 | — | 0260-volume.js |
| encParts | 17313 | 22 | — | 0260-volume.js |
| encEdge | 17337 | 14 | — | 0260-volume.js |
| nearSimples | 17352 | 12 | — | 0260-volume.js |
| nearSimple | 17364 | 1 | — | 0260-volume.js |
| shiftSq | 17366 | 1 | — | 0260-volume.js |
| encValues | 17368 | 1 | — | 0260-volume.js |
| encRound | 17370 | 39 | — | 0260-volume.js |
| encRect | 17411 | 33 | — | 0260-volume.js |
| encSum | 17446 | 28 | — | 0260-volume.js |
| encNumeric | 17476 | 6 | — | 0260-volume.js |
| encText | 17483 | 12 | — | 0260-volume.js |
| encExpr | 17497 | 13 | — | 0260-volume.js |
| encIntegral | 17512 | 20 | — | 0260-volume.js |
| encRegion | 17535 | 34 | — | 0260-volume.js |
| computeEnclosed | 17570 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17660 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17661 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17675 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17692 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17694 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17793 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17865 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17882 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17882 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17884 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17891 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17906 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17914 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17920 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17954 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17964 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17976 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18060 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18066 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18084 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18157 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18159 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18168 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18193 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18224 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18290 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18310 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18323 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18334 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18335 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18341 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18391 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18392 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18398 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18422 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18431 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18462 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18469 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18472 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18479 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18497 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18501 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18524 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18531 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18536 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18537 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18717 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18730 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18780 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18788 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18804 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18838 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18856 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18857 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18864 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18870 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18882 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18887 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18902 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18921 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18942 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18992 | 10 | — | 0290-3d-plot-1.js |
| labText | 19003 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19006 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19007 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19018 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19033 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19038 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19057 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19072 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19101 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19103 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19105 | 1 | — | 0290-3d-plot-1.js |
| digits | 19107 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19117 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19121 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19128 | 29 | — | 0290-3d-plot-1.js |
| digText | 19158 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19167 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19169 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19171 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19175 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19187 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19267 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19276 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19292 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19299 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19468 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19495 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19524 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19545 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19557 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19570 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19583 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19643 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19646 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19675 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19753 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19784 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19826 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19872 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19879 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19885 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19894 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19899 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19905 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19906 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19907 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19911 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19912 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19913 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19921 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19973 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19997 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20054 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20084 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20115 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20139 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20146 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20201 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20208 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20419 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20438 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20481 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20484 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20485 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20487 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20491 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20497 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20612 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20660 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20680 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20815 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20828 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20885 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21006 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21171 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21214 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21414 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21435 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21437 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21448 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21467 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21498 | 1 | — | 0310-3d-plot-3.js |
| pp | 21500 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21503 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21510 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21520 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21527 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21565 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21605 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21613 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21620 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21650 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21652 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21659 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21676 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21690 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21765 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21880 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21950 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21979 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22032 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22057 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22116 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22128 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22380 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22384 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23167 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23180 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23201 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23232 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23452 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23453 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23455 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23464 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23465 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23467 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23470 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23471 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23477 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23488 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23489 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23502 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23535 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23547 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23567 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23590 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23614 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23635 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23650 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23670 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23695 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23705 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23728 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23757 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24281 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24287 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24289 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24308 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24366 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24370 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24376 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24384 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24396 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24598 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24601 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24604 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24605 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24606 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24632 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24639 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24651 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24660 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24680 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24703 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24709 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24713 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24732 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24770 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24814 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24848 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24850 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24851 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24857 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24859 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24871 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24884 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24896 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24907 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24926 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24939 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24961 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24968 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24980 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24985 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25030 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25058 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25073 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25110 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25178 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25389 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25414 | 14 | — | 0380-user-definitions.js |
| noteNames | 25429 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25445 | 26 | — | 0380-user-definitions.js |
| renameDef | 25475 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25484 | 1 | — | 0380-user-definitions.js |
| openDefs | 25485 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25632 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25640 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25659 | 9 | — | 0390-exchange-rates.js |
| openRates | 25668 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25702 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25712 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25713 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25722 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25733 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25743 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25787 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25807 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25818 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25831 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25844 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25845 | 28 | — | 0400-history-search-selection.js |
| selKey | 25878 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25879 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25903 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25928 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25936 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25964 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25972 | 12 | — | 0400-history-search-selection.js |
| selMore | 25984 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26057 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26062 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26074 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26075 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26091 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26100 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26125 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26150 | 12 | — | 0410-memory-keys.js |
| showMemory | 26162 | 6 | — | 0410-memory-keys.js |
| memOp | 26174 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26191 | 3 | — | 0410-memory-keys.js |
| memAdd | 26194 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26244 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26261 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26271 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26277 | 5 | — | 0420-what-is-new.js |
| closeNews | 26284 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26285 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26330 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26353 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26354 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26357 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26368 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26370 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26399 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26409 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26414 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26423 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26473 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26475 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26491 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26500 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26509 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26527 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26549 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26567 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26576 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26593 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26596 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26602 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26611 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26621 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26632 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26655 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26676 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26677 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26691 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26697 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26703 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26718 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26822 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26829 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26857 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26863 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26872 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26879 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26888 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26893 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26898 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26899 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26900 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26909 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26914 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26925 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26932 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26956 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26959 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26976 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27007 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27014 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27017 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27020 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27024 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27035 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27054 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27269 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27287 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27289 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27297 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27300 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27309 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27316 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27323 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27351 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27352 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27356 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27368 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27382 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27444 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27477 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27566 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27579 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27612 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27675 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27677 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27713 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27720 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27722 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27723 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27725 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27725 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27726 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27728 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27730 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27731 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27734 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27738 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27738 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27740 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27741 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27742 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27744 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27746 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27759 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27765 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27768 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27769 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27773 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27834 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27844 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27854 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27957 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28032 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28082 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28155 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28195 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28200 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28206 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28264 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28271 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28273 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28293 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28294 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28295 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28297 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28300 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28301 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28347 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28362 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28366 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28372 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28378 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28424 | 1 | — | 0450-conversion.js |
| fuelFrom | 28425 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28428 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28447 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28449 | 5 | — | 0460-statistics-1.js |
| statNum | 28455 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28470 | 5 | — | 0460-statistics-1.js |
| statVal | 28479 | 4 | — | 0460-statistics-1.js |
| statPlain | 28491 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28502 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28514 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28526 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28539 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28546 | 4 | — | 0460-statistics-1.js |
| statMedian | 28556 | 1 | — | 0460-statistics-1.js |
| statSum | 28560 | 5 | — | 0460-statistics-1.js |
| statOne | 28566 | 17 | — | 0460-statistics-1.js |
| allSame | 28586 | 1 | — | 0460-statistics-1.js |
| statLine | 28589 | 17 | — | 0460-statistics-1.js |
| statR2 | 28608 | 10 | — | 0460-statistics-1.js |
| statModels | 28619 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28738 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28748 | 14 | — | 0460-statistics-1.js |
| slipKey | 28790 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28792 | 155 | — | 0460-statistics-1.js |
| importDecode | 28962 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28979 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29000 | 7 | — | 0460-statistics-1.js |
| importParse | 29008 | 33 | — | 0460-statistics-1.js |
| importFailText | 29041 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29052 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29067 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29142 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29166 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29172 | 2 | — | 0460-statistics-1.js |
| noteWord | 29175 | 1 | — | 0460-statistics-1.js |
| noteUses | 29177 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29191 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29854 | 9 | — | 0460-statistics-1.js |
| DISTS | 29864 | 7 | — | 0460-statistics-1.js |
| distCheck | 29873 | 7 | — | 0460-statistics-1.js |
| distPdf | 29881 | 14 | — | 0460-statistics-1.js |
| distMoments | 29916 | 7 | — | 0470-statistics-2.js |
| distRange | 29923 | 8 | — | 0470-statistics-2.js |
| distExpr | 29937 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29954 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29997 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30025 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30041 | 8 | — | 0470-statistics-2.js |
| tickNum | 30049 | 1 | — | 0470-statistics-2.js |
| binStep | 30053 | 10 | — | 0470-statistics-2.js |
| statPoly | 30064 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30085 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30087 | 1 | — | 0470-statistics-2.js |
| statsNow | 30093 | 1 | — | 0470-statistics-2.js |
| statsWith | 30100 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30112 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30135 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30149 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30886 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31251 | 1 | — | 0480-tools-1.js |
| toolMatches | 31252 | 6 | — | 0480-tools-1.js |
| toolTexts | 31263 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31276 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31285 | 4 | — | 0480-tools-1.js |
| toolMoment | 31294 | 1 | — | 0480-tools-1.js |
| toolCopy | 31295 | 1 | — | 0480-tools-1.js |
| toolKeep | 31296 | 1 | — | 0480-tools-1.js |
| toolMemo | 31298 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31299 | 1 | — | 0480-tools-1.js |
| itApi | 31300 | 8 | — | 0480-tools-1.js |
| loadCAD | 31309 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31315 | 4 | — | 0480-tools-1.js |
| cadApi | 31319 | 12 | — | 0480-tools-1.js |
| openCAD | 31331 | 4 | — | 0480-tools-1.js |
| pickCad | 31337 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31362 | 8 | — | 0480-tools-1.js |
| cadArrived | 31370 | 26 | — | 0480-tools-1.js |
| loadAR | 31397 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31400 | 4 | — | 0480-tools-1.js |
| arApi | 31406 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31413 | 3 | — | 0480-tools-1.js |
| loadTech | 31419 | 4 | — | 0480-tools-1.js |
| jsonOf | 31423 | 1 | — | 0480-tools-1.js |
| techApi | 31424 | 23 | — | 0480-tools-1.js |
| openTech | 31447 | 3 | — | 0480-tools-1.js |
| addToolLine | 31452 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31465 | 1 | — | 0480-tools-1.js |
| itKindOf | 31470 | 15 | — | 0480-tools-1.js |
| itWork | 31485 | 4 | — | 0480-tools-1.js |
| itPreview | 31490 | 8 | — | 0480-tools-1.js |
| itCommit | 31499 | 8 | — | 0480-tools-1.js |
| updateItBand | 31510 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31526 | 3 | — | 0480-tools-1.js |
| useTool | 31529 | 11 | — | 0480-tools-1.js |
| toolRow | 31540 | 5 | — | 0480-tools-1.js |
| openTools | 31545 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31588 | 2 | — | 0480-tools-1.js |
| PV | 31591 | 23 | — | 0480-tools-1.js |
| PHYS | 31616 | 144 | — | 0480-tools-1.js |
| sigDigits | 31761 | 8 | — | 0480-tools-1.js |
| sigRound | 31771 | 13 | — | 0480-tools-1.js |
| unitShow | 31785 | 1 | — | 0480-tools-1.js |
| supNum | 31786 | 1 | — | 0480-tools-1.js |
| unitDim | 31789 | 8 | — | 0480-tools-1.js |
| physValue | 31799 | 11 | — | 0480-tools-1.js |
| physParse | 31811 | 6 | — | 0480-tools-1.js |
| physSolve | 31818 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31858 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 32057 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32058 | 1 | — | 0480-tools-1.js |
| prRng | 32061 | 5 | — | 0480-tools-1.js |
| prGcd | 32066 | 1 | — | 0480-tools-1.js |
| prQ | 32067 | 1 | — | 0480-tools-1.js |
| prQtext | 32068 | 1 | — | 0480-tools-1.js |
| prPoly | 32071 | 9 | — | 0480-tools-1.js |
| prMake | 32081 | 75 | — | 0480-tools-1.js |
| prSteps | 32157 | 1 | — | 0480-tools-1.js |
| prAsk | 32158 | 6 | — | 0480-tools-1.js |
| prAnswer | 32165 | 8 | — | 0480-tools-1.js |
| prParts | 32174 | 7 | — | 0480-tools-1.js |
| prJudge | 32182 | 23 | — | 0480-tools-1.js |
| prHint | 32206 | 11 | — | 0480-tools-1.js |
| prRedo | 32217 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32218 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32219 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32223 | 2 | — | 0480-tools-1.js |
| prIsIT | 32225 | 1 | — | 0480-tools-1.js |
| prSub | 32226 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32227 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32228 | 76 | — | 0480-tools-1.js |
| prAskIT | 32304 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32330 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32342 | 18 | — | 0480-tools-1.js |
| prHintIT | 32361 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32389 | 32 | — | 0480-tools-1.js |
| itGoName | 32537 | 6 | — | 0490-tools-2.js |
| itGo | 32543 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32548 | 23 | — | 0490-tools-2.js |
| openITIndex | 32571 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32585 | 13 | — | 0490-tools-2.js |
| prPrint | 32598 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32608 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32718 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32802 | 1 | — | 0490-tools-2.js |
| cardOf | 32811 | 1 | — | 0490-tools-2.js |
| levelName | 32812 | 1 | — | 0490-tools-2.js |
| openLearn | 32813 | 30 | — | 0490-tools-2.js |
| cardGraph | 32844 | 34 | — | 0490-tools-2.js |
| cardExample | 32881 | 18 | — | 0490-tools-2.js |
| cardSection | 32899 | 1 | — | 0490-tools-2.js |
| symLearned | 32916 | 1 | — | 0490-tools-2.js |
| symDictInto | 32917 | 26 | — | 0490-tools-2.js |
| symExample | 32945 | 5 | — | 0490-tools-2.js |
| symSlider | 32951 | 25 | — | 0490-tools-2.js |
| openSymCard | 32977 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33004 | 33 | — | 0490-tools-2.js |
| openCard | 33038 | 34 | — | 0490-tools-2.js |
| autoArgs | 33073 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33083 | 27 | — | 0490-tools-2.js |
| keyWhere | 33114 | 8 | — | 0490-tools-2.js |
| howShown | 33122 | 1 | — | 0490-tools-2.js |
| howGo | 33123 | 1 | — | 0490-tools-2.js |
| howRow | 33124 | 9 | — | 0490-tools-2.js |
| cardForLine | 33134 | 24 | — | 0490-tools-2.js |
| cardKeys | 33159 | 1 | — | 0490-tools-2.js |
| cardHow | 33164 | 7 | — | 0490-tools-2.js |
| lsE | 33172 | 1 | — | 0490-tools-2.js |
| lsS | 33173 | 1 | — | 0490-tools-2.js |
| lessonFill | 33184 | 10 | — | 0490-tools-2.js |
| prHow | 33195 | 1 | — | 0490-tools-2.js |
| unitSheet | 33198 | 10 | — | 0490-tools-2.js |
| newestLine | 33211 | 1 | — | 0490-tools-2.js |
| openToolId | 33212 | 1 | — | 0490-tools-2.js |
| open3dTry | 33213 | 7 | — | 0490-tools-2.js |
| needLine | 33220 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33221 | 36 | — | 0490-tools-2.js |
| openAppCard | 33257 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33276 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33281 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33289 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33301 | 8 | — | 0500-lists.js |
| openLists | 33309 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33319 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33378 | 2 | — | 0510-result-actions.js |
| copyActs | 33380 | 1 | — | 0510-result-actions.js |
| valueSheet | 33381 | 6 | — | 0510-result-actions.js |
| resultSheet | 33389 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33403 | 7 | — | 0510-result-actions.js |
| keepResult | 33415 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33582 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33784 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33820 | 10 | — | 0520-settings.js |
| fitBar | 33836 | 8 | — | 0520-settings.js |
| fitEntry | 33854 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33870 | 10 | — | 0520-settings.js |
| precisionSheet | 33881 | 14 | — | 0520-settings.js |
| cycle | 33895 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33921 | 5 | — | 0530-about.js |
| shareApp | 33927 | 6 | — | 0530-about.js |
| sendFeedback | 33935 | 9 | — | 0530-about.js |
| openAbout | 33944 | 51 | — | 0530-about.js |
| loadLicenses | 33996 | 10 | — | 0530-about.js |
| openLicenses | 34006 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34036 | 1 | — | 0540-pro.js |
| proPrompt | 34042 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34079 | 5 | — | 0540-pro.js |
| openTerms | 34087 | 1 | — | 0540-pro.js |
| cautionLine | 34093 | 4 | — | 0540-pro.js |
| joinSentences | 34098 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34103 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34115 | 1 | — | 0540-pro.js |
| PRO_LINE | 34117 | 24 | — | 0540-pro.js |
| PRO_INFO | 34142 | 32 | — | 0540-pro.js |
| proFeatures | 34178 | 7 | — | 0540-pro.js |
| proIco | 34208 | 6 | — | 0540-pro.js |
| freeFeatures | 34215 | 6 | — | 0540-pro.js |
| openPro | 34221 | 7 | — | 0540-pro.js |
| proStrip | 34232 | 18 | — | 0540-pro.js |
| fillPro | 34250 | 78 | — | 0540-pro.js |
| buyPro | 34328 | 4 | — | 0540-pro.js |
| restorePro | 34332 | 5 | — | 0540-pro.js |
| proChanged | 34338 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34354 | 30 | — | 0550-export.js |
| plainNumber | 34389 | 4 | — | 0550-export.js |
| clearHistImport | 34401 | 4 | histImport | 0550-export.js |
| importHistory | 34405 | 6 | histImport | 0550-export.js |
| csvContext | 34426 | 6 | — | 0550-export.js |
| readContext | 34432 | 13 | — | 0550-export.js |
| mapSnapshot | 34445 | 1 | — | 0550-export.js |
| fitFormOk | 34450 | 1 | — | 0550-export.js |
| histArith | 34456 | 28 | — | 0550-export.js |
| histValueOk | 34484 | 1 | — | 0550-export.js |
| histDec | 34492 | 1 | — | 0550-export.js |
| histKindCell | 34500 | 1 | — | 0550-export.js |
| histValueCell | 34507 | 1 | — | 0550-export.js |
| histSolFits | 34510 | 9 | — | 0550-export.js |
| histValueFits | 34522 | 21 | — | 0550-export.js |
| histToolFromFile | 34547 | 15 | — | 0550-export.js |
| histKeyExpr | 34563 | 1 | — | 0550-export.js |
| histFromComma | 34565 | 7 | — | 0550-export.js |
| histFromFile | 34576 | 6 | — | 0550-export.js |
| histExprFromFile | 34585 | 4 | — | 0550-export.js |
| histMinute | 34591 | 1 | — | 0550-export.js |
| histFileSame | 34604 | 23 | — | 0550-export.js |
| histAnswerKey | 34630 | 6 | — | 0550-export.js |
| histSameLine | 34639 | 2 | — | 0550-export.js |
| renumberRead | 34645 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34660 | 6 | — | 0550-export.js |
| parseHistoryFile | 34667 | 91 | — | 0550-export.js |
| histCsvKey | 34783 | 1 | — | 0550-export.js |
| readHistoryFile | 34792 | 85 | histPinned | 0550-export.js |
| historyFileText | 34881 | 1 | — | 0550-export.js |
| exportHistory | 34884 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34915 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34920 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34928 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34938 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34944 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34953 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34971 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35001 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35024 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35031 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35066 | 7 | — | 0570-back-pause.js |
| resetKeys | 35077 | 5 | — | 0570-back-pause.js |
| resetSheet | 35082 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35107 | 12 | — | 0570-back-pause.js |
| undoReady | 35121 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35125 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35127 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35130 | 7 | — | 0570-back-pause.js |
| resetAll | 35137 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35167 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35173 | 10 | — | 0570-back-pause.js |
| resetUndo | 35183 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35243 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35252 | 4 | — | 0570-back-pause.js |
| plainObj | 35256 | 1 | — | 0570-back-pause.js |
| keptInner | 35258 | 1 | — | 0570-back-pause.js |
| nameOk | 35260 | 1 | — | 0570-back-pause.js |
| textOk | 35261 | 1 | — | 0570-back-pause.js |
| defVarOk | 35262 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35263 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35266 | 2 | — | 0570-back-pause.js |
| backupValue | 35269 | 53 | — | 0570-back-pause.js |
| backupCheck | 35325 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35374 | 4 | — | 0570-back-pause.js |
| utf8Size | 35399 | 10 | — | 0570-back-pause.js |
| megabytes | 35409 | 1 | — | 0570-back-pause.js |
| groupedInt | 35410 | 1 | — | 0570-back-pause.js |
| backupOver | 35412 | 35 | — | 0570-back-pause.js |
| backupData | 35448 | 23 | — | 0570-back-pause.js |
| backupExport | 35471 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35508 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35522 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35540 | 13 | — | 0570-back-pause.js |
| backupArrived | 35554 | 7 | — | 0570-back-pause.js |
| backupSheet | 35562 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35592 | 12 | — | 0570-back-pause.js |
| backupApply | 35604 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35652 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35653 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35686 | 3 | — | 0580-boot.js |
| activeSkin | 35689 | 1 | — | 0580-boot.js |
| skinFace | 35691 | 6 | — | 0580-boot.js |
| openSettingAt | 35698 | 8 | — | 0580-boot.js |
| openThemes | 35707 | 5 | — | 0580-boot.js |
| closeSkinTip | 35717 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35718 | 21 | skinTip | 0580-boot.js |
| tellBars | 35742 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35752 | 7 | — | 0580-boot.js |
| addKeyHint | 35760 | 4 | — | 0580-boot.js |
| syncKeyHints | 35764 | 6 | — | 0580-boot.js |
| fitKeyHints | 35772 | 13 | — | 0580-boot.js |
| applyTheme | 35786 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35817 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35841 | 20 | — | 0580-boot.js |
| chooseLanguage | 35864 | 5 | — | 0580-boot.js |
| langAutoLabel | 35870 | 5 | — | 0580-boot.js |
| langAutoNote | 35875 | 1 | — | 0580-boot.js |
| setLanguage | 35876 | 25 | — | 0580-boot.js |
| boot | 35925 | 28 | — | 0580-boot.js |
| startupMark | 35958 | 8 | — | 0580-boot.js |
| startEngine | 35966 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
