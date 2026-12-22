# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,962、ページの関数の一番上の関数 1,570、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22323 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30088 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29130 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23696 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22067 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5058 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26993 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25117 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15890 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33521 | 202 | settings | 0520-settings.js |
| openPlot | 13059 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21153 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24335 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31797 | 191 | tools | 0480-tools-1.js |
| openWhole | 8671 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18476 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20147 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19238 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16113 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20945 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30825 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28731 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25424 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31555 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16678 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15635 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10893 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15390 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13736 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20619 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11041 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1512 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2502 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27223 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1384 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10404 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1519 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2008 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2243 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25597 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7825 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2467 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25725 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29004 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1516 | 45 | 2 | keepLine, releaseKept |
| histSel | 1492 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1521 | 7 | 2 | liveCell, liveCellOff |
| page | 1803 | 7 | 2 | setPage, settingsChanged |
| sugData | 11919 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35590 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1492 | 4 | 2 | closeNews, showNews |
| memory | 1494 | 4 | 2 | memAdd, memOp |
| fromBand | 1522 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5035 | 3 | 2 | commit, commitWork |
| stopping | 5035 | 3 | 2 | commit, commitWork |
| skinTip | 35655 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1492 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1521 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1592 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 722 | 1 | 2 | openSettings, saveSettings |
| livePending | 1520 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5035 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11381 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11919 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34337 | 1 | 2 | clearHistImport, importHistory |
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
| digitsSeen | 26438 | 4 | 1 | digitsMark |
| histReveal | 1525 | 3 | 1 | revealHistLine |
| pinch | 1652 | 3 | 1 | bindPinch |
| engineName | 33850 | 3 | 1 | startEngine |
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
| refsAt | 10696 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10699 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10710 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10711 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10728 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10743 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10744 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10746 | 33 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10784 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10800 | 17 | — | 0150-a-line-of-the.js |
| isAnsNow | 10820 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10821 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10832 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10845 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10879 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10893 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11033 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11042 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11060 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11069 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11090 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11096 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11117 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11123 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11133 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11148 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11180 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11185 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11224 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11243 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11287 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11354 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11362 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11382 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11387 | 14 | — | 0160-examples.js |
| runStarter | 11401 | 6 | nextOpts | 0160-examples.js |
| useExample | 11549 | 5 | — | 0160-examples.js |
| openExamples | 11554 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11588 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11623 | 7 | — | 0170-catalogs.js |
| catName | 11667 | 1 | — | 0170-catalogs.js |
| openCatalog | 11786 | 73 | — | 0170-catalogs.js |
| catalogRow | 11859 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11892 | 11 | — | 0170-catalogs.js |
| useItem | 11903 | 5 | — | 0170-catalogs.js |
| unitText | 11945 | 5 | — | 0170-catalogs.js |
| loadSugData | 11950 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11957 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11985 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12001 | 15 | — | 0170-catalogs.js |
| unitsIn | 12018 | 14 | — | 0170-catalogs.js |
| unitNote | 12032 | 1 | — | 0170-catalogs.js |
| conversionChips | 12034 | 13 | — | 0170-catalogs.js |
| nameChips | 12049 | 40 | — | 0170-catalogs.js |
| unitCategory | 12090 | 4 | — | 0170-catalogs.js |
| showSuggest | 12094 | 11 | — | 0170-catalogs.js |
| applySuggest | 12106 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12127 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12167 | 62 | — | 0170-catalogs.js |
| argContext | 12234 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12252 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12287 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12315 | 1 | — | 0180-plot.js |
| topParts | 12317 | 12 | — | 0180-plot.js |
| topEquals | 12330 | 9 | — | 0180-plot.js |
| lineItems | 12342 | 28 | — | 0180-plot.js |
| equal2dKey | 12374 | 1 | — | 0180-plot.js |
| equal2dFor | 12375 | 9 | — | 0180-plot.js |
| plotItems | 12384 | 7 | — | 0180-plot.js |
| itemDefines | 12394 | 1 | — | 0180-plot.js |
| boxKind | 12408 | 1 | — | 0180-plot.js |
| tRange | 12410 | 1 | — | 0180-plot.js |
| sampleCurve | 12412 | 27 | — | 0180-plot.js |
| marchCells | 12441 | 48 | — | 0180-plot.js |
| gridAxis | 12489 | 1 | — | 0180-plot.js |
| computeImplicit | 12491 | 50 | — | 0180-plot.js |
| implicitWindow | 12542 | 8 | — | 0180-plot.js |
| shownExpr | 12553 | 1 | — | 0180-plot.js |
| setItems | 12554 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12594 | 1 | — | 0190-sliders.js |
| sliderLetters | 12596 | 13 | — | 0190-sliders.js |
| withSliders | 12610 | 4 | — | 0190-sliders.js |
| sliderOf | 12617 | 9 | — | 0190-sliders.js |
| sliderSet | 12626 | 5 | — | 0190-sliders.js |
| sliderNum | 12632 | 5 | — | 0190-sliders.js |
| sliderValues | 12637 | 5 | — | 0190-sliders.js |
| sliderShown | 12642 | 1 | — | 0190-sliders.js |
| sliderBox | 12645 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12771 | 22 | — | 0190-sliders.js |
| sliderGif | 12795 | 39 | — | 0190-sliders.js |
| frameWithBand | 12835 | 12 | — | 0190-sliders.js |
| closedCurve | 12849 | 6 | — | 0190-sliders.js |
| selfCrossings | 12861 | 35 | — | 0190-sliders.js |
| crossesItself | 12896 | 38 | — | 0190-sliders.js |
| overlapShare | 12937 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12973 | 1 | — | 0190-sliders.js |
| curveValue | 12974 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12988 | 23 | — | 0190-sliders.js |
| computeCurves | 13011 | 9 | — | 0190-sliders.js |
| curvesBox | 13021 | 8 | — | 0190-sliders.js |
| drawCurves | 13029 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13049 | 10 | — | 0190-sliders.js |
| openPlot | 13059 | 197 | — | 0190-sliders.js |
| openPlotWith | 13264 | 30 | — | 0190-sliders.js |
| askEngine | 13300 | 4 | — | 0190-sliders.js |
| numValue | 13308 | 4 | — | 0190-sliders.js |
| exactText | 13313 | 4 | — | 0190-sliders.js |
| applyPending | 13318 | 45 | — | 0190-sliders.js |
| compute | 13363 | 92 | — | 0190-sliders.js |
| autoView | 13455 | 50 | — | 0190-sliders.js |
| ctlRoom | 13506 | 4 | — | 0190-sliders.js |
| withoutRoom | 13511 | 5 | — | 0190-sliders.js |
| gifRoom | 13517 | 5 | — | 0190-sliders.js |
| niceStep | 13522 | 6 | — | 0190-sliders.js |
| engineNum | 13529 | 3 | — | 0190-sliders.js |
| fmt | 13533 | 7 | — | 0190-sliders.js |
| gridValues | 13542 | 8 | — | 0190-sliders.js |
| viewOk | 13551 | 4 | — | 0190-sliders.js |
| draw | 13555 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13666 | 27 | — | 0190-sliders.js |
| shortValue | 13695 | 10 | — | 0190-sliders.js |
| zoom | 13705 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13736 | 134 | — | 0190-sliders.js |
| showPoint | 13870 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13896 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13945 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13946 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13951 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13967 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13971 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13972 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13987 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14014 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14024 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14045 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14097 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14101 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14102 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14104 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14113 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14124 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14135 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14146 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14170 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14183 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14204 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14211 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14218 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14237 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14255 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14257 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14270 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14297 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14299 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14304 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14317 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14325 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14327 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14346 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14369 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14375 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14382 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14401 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14427 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14439 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14452 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14459 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14460 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14462 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14463 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14469 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14486 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14513 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14581 | 56 | — | 0230-area.js |
| syncAreaBox | 14638 | 8 | — | 0230-area.js |
| setAreaOpen | 14648 | 11 | — | 0230-area.js |
| revToggled | 14661 | 11 | — | 0230-area.js |
| revFailed | 14680 | 6 | — | 0230-area.js |
| revLit | 14686 | 1 | — | 0230-area.js |
| revTo3d | 14687 | 25 | — | 0230-area.js |
| revHint | 14714 | 5 | — | 0230-area.js |
| revReady | 14721 | 7 | — | 0230-area.js |
| buildShapes | 14732 | 27 | — | 0230-area.js |
| buildShapes2d | 14759 | 1 | — | 0230-area.js |
| drawShape2d | 14762 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14773 | 19 | — | 0230-area.js |
| areaG | 14792 | 1 | — | 0230-area.js |
| areaTyped | 14796 | 1 | — | 0230-area.js |
| areaPairChanged | 14797 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14864 | 16 | — | 0230-area.js |
| findCrossings | 14882 | 32 | — | 0230-area.js |
| niceNumber | 14916 | 14 | — | 0230-area.js |
| short | 14930 | 1 | — | 0230-area.js |
| numberPart | 14932 | 4 | — | 0230-area.js |
| splitRoots | 14937 | 8 | — | 0230-area.js |
| computeArea | 14948 | 10 | — | 0230-area.js |
| areaKey | 14959 | 4 | — | 0230-area.js |
| showAreaMode | 14963 | 7 | — | 0230-area.js |
| setAreaMode | 14970 | 11 | — | 0230-area.js |
| revealArea | 14982 | 9 | — | 0230-area.js |
| computeAreaOnly | 14992 | 72 | — | 0230-area.js |
| numberPartVec | 15064 | 1 | — | 0230-area.js |
| seriesY | 15067 | 11 | — | 0230-area.js |
| drawArea | 15078 | 88 | — | 0230-area.js |
| fmtK | 15167 | 5 | — | 0230-area.js |
| revState | 15173 | 4 | — | 0230-area.js |
| revUndoable | 15177 | 12 | — | 0230-area.js |
| revRestore | 15189 | 7 | — | 0230-area.js |
| revOpen | 15197 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15216 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15217 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15219 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15224 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15234 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15237 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15250 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15284 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15291 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15299 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15319 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15329 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15333 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15388 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15390 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15528 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15555 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15635 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15779 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15811 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15824 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15840 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15841 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15843 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15855 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15868 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15875 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15879 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15890 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16096 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16113 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16279 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16297 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16300 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16324 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16344 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16351 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16376 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16389 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16455 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16569 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16604 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16617 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16647 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16669 | 1 | — | 0260-volume.js |
| shapeTo3d | 16671 | 7 | — | 0260-volume.js |
| buildVolume3d | 16678 | 143 | — | 0260-volume.js |
| volumeAuto | 16823 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16835 | 6 | — | 0260-volume.js |
| drawSphere | 16843 | 25 | — | 0260-volume.js |
| clearVolume | 16869 | 8 | — | 0260-volume.js |
| setVolumeShade | 16879 | 15 | — | 0260-volume.js |
| solidNow | 16902 | 7 | — | 0260-volume.js |
| showSolidValues | 16909 | 17 | — | 0260-volume.js |
| solidRefresh | 16927 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16932 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16939 | 30 | — | 0260-volume.js |
| volumeSetup | 16970 | 10 | — | 0260-volume.js |
| realRegion | 16990 | 9 | — | 0260-volume.js |
| findRealRegion | 16999 | 58 | — | 0260-volume.js |
| signChanges | 17058 | 9 | — | 0260-volume.js |
| polar | 17067 | 1 | — | 0260-volume.js |
| regionExpr | 17070 | 6 | — | 0260-volume.js |
| regionNumeric | 17078 | 10 | — | 0260-volume.js |
| regionDigits | 17089 | 1 | — | 0260-volume.js |
| regionExact | 17095 | 1 | — | 0260-volume.js |
| regionIntegral | 17098 | 9 | — | 0260-volume.js |
| aboutValue | 17108 | 1 | — | 0260-volume.js |
| computeVolume | 17111 | 32 | — | 0260-volume.js |
| encOffer | 17146 | 9 | — | 0260-volume.js |
| computeSurface | 17157 | 64 | — | 0260-volume.js |
| encD | 17244 | 1 | — | 0260-volume.js |
| encGrid | 17246 | 5 | — | 0260-volume.js |
| encParts | 17252 | 22 | — | 0260-volume.js |
| encEdge | 17276 | 14 | — | 0260-volume.js |
| nearSimples | 17291 | 12 | — | 0260-volume.js |
| nearSimple | 17303 | 1 | — | 0260-volume.js |
| shiftSq | 17305 | 1 | — | 0260-volume.js |
| encValues | 17307 | 1 | — | 0260-volume.js |
| encRound | 17309 | 39 | — | 0260-volume.js |
| encRect | 17350 | 33 | — | 0260-volume.js |
| encSum | 17385 | 28 | — | 0260-volume.js |
| encNumeric | 17415 | 6 | — | 0260-volume.js |
| encText | 17422 | 12 | — | 0260-volume.js |
| encExpr | 17436 | 13 | — | 0260-volume.js |
| encIntegral | 17451 | 20 | — | 0260-volume.js |
| encRegion | 17474 | 34 | — | 0260-volume.js |
| computeEnclosed | 17509 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17599 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17600 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17614 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17631 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17633 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17732 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17804 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17821 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17821 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17823 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17830 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17845 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17853 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17859 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17893 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17903 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17915 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17999 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18005 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18023 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18096 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18098 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18107 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18132 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18163 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18229 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18249 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18262 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18273 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18274 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18280 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18330 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18331 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18337 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18361 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18370 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18401 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18408 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18411 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18418 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18436 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18440 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18463 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18470 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18475 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18476 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18656 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18669 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18719 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18727 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18743 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18777 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18795 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18796 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18803 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18809 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18821 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18826 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18841 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18860 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18881 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18931 | 10 | — | 0290-3d-plot-1.js |
| labText | 18942 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18945 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18946 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18957 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18972 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18977 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18996 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19011 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19040 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19042 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19044 | 1 | — | 0290-3d-plot-1.js |
| digits | 19046 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19056 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19060 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19067 | 29 | — | 0290-3d-plot-1.js |
| digText | 19097 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19106 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19108 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19110 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19114 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19126 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19206 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19215 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19231 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19238 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19407 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19434 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19463 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19484 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19496 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19509 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19522 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19582 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19585 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19614 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19692 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19723 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19765 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19811 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19818 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19824 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19833 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19838 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19844 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19845 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19846 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19850 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19851 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19852 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19860 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19912 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19936 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19993 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20023 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20054 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20078 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20085 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20140 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20147 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20358 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20377 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20420 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20423 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20424 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20426 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20430 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20436 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20551 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20599 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20619 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20754 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20767 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20824 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20945 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21110 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21153 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21353 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21374 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21376 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21387 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21406 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21437 | 1 | — | 0310-3d-plot-3.js |
| pp | 21439 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21442 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21449 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21459 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21466 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21504 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21544 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21552 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21559 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21589 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21591 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21598 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21615 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21629 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21704 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21819 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21889 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21918 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21971 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21996 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22055 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22067 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22319 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22323 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23106 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23119 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23140 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23171 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23391 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23392 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23394 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23403 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23404 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23406 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23409 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23410 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23416 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23427 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23428 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23441 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23474 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23486 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23506 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23529 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23553 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23574 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23589 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23609 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23634 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23644 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23667 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23696 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24220 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24226 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24228 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24247 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24305 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24309 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24315 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24323 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24335 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24537 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24540 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24543 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24544 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24545 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24571 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24578 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24590 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24599 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24619 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24642 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24648 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24652 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24671 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24709 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24753 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24787 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24789 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24790 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24796 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24798 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24810 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24823 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24835 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24846 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24865 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24878 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24900 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24907 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24919 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24924 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24969 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24997 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25012 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25049 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25117 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25328 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25353 | 14 | — | 0380-user-definitions.js |
| noteNames | 25368 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25384 | 26 | — | 0380-user-definitions.js |
| renameDef | 25414 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25423 | 1 | — | 0380-user-definitions.js |
| openDefs | 25424 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25571 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25579 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25598 | 9 | — | 0390-exchange-rates.js |
| openRates | 25607 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25641 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25651 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25652 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25661 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25672 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25682 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25726 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25746 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25757 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25770 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25783 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25784 | 28 | — | 0400-history-search-selection.js |
| selKey | 25817 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25818 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25842 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25867 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25875 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25903 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25911 | 12 | — | 0400-history-search-selection.js |
| selMore | 25923 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 25996 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26001 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26013 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26014 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26030 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26039 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26064 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26089 | 12 | — | 0410-memory-keys.js |
| showMemory | 26101 | 6 | — | 0410-memory-keys.js |
| memOp | 26113 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26130 | 3 | — | 0410-memory-keys.js |
| memAdd | 26133 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26183 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26200 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26210 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26216 | 5 | — | 0420-what-is-new.js |
| closeNews | 26223 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26224 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26269 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26292 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26293 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26296 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26307 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26309 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26338 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26348 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26353 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26362 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26412 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26414 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26430 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26439 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26448 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26466 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26488 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26506 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26515 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26532 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26535 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26541 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26550 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26560 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26571 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26594 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26615 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26616 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26630 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26636 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26642 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26657 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26761 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26768 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26796 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26802 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26811 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26818 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26827 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26832 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26837 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26838 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26839 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26848 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26853 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26864 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26871 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26895 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26898 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26915 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26946 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26953 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26956 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26959 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26963 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26974 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26993 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27208 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27226 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27228 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27236 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27239 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27248 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27255 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27262 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27290 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27291 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27295 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27307 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27321 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27383 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27416 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27505 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27518 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27551 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27614 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27616 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27652 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27659 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27661 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27662 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27664 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27664 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27665 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27667 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27669 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27670 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27673 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27677 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27677 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27679 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27680 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27681 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27683 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27685 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27698 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27704 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27707 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27708 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27712 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27773 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27783 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27793 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27896 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27971 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28021 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28094 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28134 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28139 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28145 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28203 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28210 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28212 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28234 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28240 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28286 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28301 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28305 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28311 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28317 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28363 | 1 | — | 0450-conversion.js |
| fuelFrom | 28364 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28367 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28386 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28388 | 5 | — | 0460-statistics-1.js |
| statNum | 28394 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28409 | 5 | — | 0460-statistics-1.js |
| statVal | 28418 | 4 | — | 0460-statistics-1.js |
| statPlain | 28430 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28441 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28453 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28465 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28478 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28485 | 4 | — | 0460-statistics-1.js |
| statMedian | 28495 | 1 | — | 0460-statistics-1.js |
| statSum | 28499 | 5 | — | 0460-statistics-1.js |
| statOne | 28505 | 17 | — | 0460-statistics-1.js |
| allSame | 28525 | 1 | — | 0460-statistics-1.js |
| statLine | 28528 | 17 | — | 0460-statistics-1.js |
| statR2 | 28547 | 10 | — | 0460-statistics-1.js |
| statModels | 28558 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28677 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28687 | 14 | — | 0460-statistics-1.js |
| slipKey | 28729 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28731 | 155 | — | 0460-statistics-1.js |
| importDecode | 28901 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28918 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28939 | 7 | — | 0460-statistics-1.js |
| importParse | 28947 | 33 | — | 0460-statistics-1.js |
| importFailText | 28980 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28991 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29006 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29081 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29105 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29111 | 2 | — | 0460-statistics-1.js |
| noteWord | 29114 | 1 | — | 0460-statistics-1.js |
| noteUses | 29116 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29130 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29793 | 9 | — | 0460-statistics-1.js |
| DISTS | 29803 | 7 | — | 0460-statistics-1.js |
| distCheck | 29812 | 7 | — | 0460-statistics-1.js |
| distPdf | 29820 | 14 | — | 0460-statistics-1.js |
| distMoments | 29855 | 7 | — | 0470-statistics-2.js |
| distRange | 29862 | 8 | — | 0470-statistics-2.js |
| distExpr | 29876 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29893 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29936 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29964 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29980 | 8 | — | 0470-statistics-2.js |
| tickNum | 29988 | 1 | — | 0470-statistics-2.js |
| binStep | 29992 | 10 | — | 0470-statistics-2.js |
| statPoly | 30003 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30024 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30026 | 1 | — | 0470-statistics-2.js |
| statsNow | 30032 | 1 | — | 0470-statistics-2.js |
| statsWith | 30039 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30051 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30074 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30088 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30825 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31190 | 1 | — | 0480-tools-1.js |
| toolMatches | 31191 | 6 | — | 0480-tools-1.js |
| toolTexts | 31202 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31215 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31224 | 4 | — | 0480-tools-1.js |
| toolMoment | 31233 | 1 | — | 0480-tools-1.js |
| toolCopy | 31234 | 1 | — | 0480-tools-1.js |
| toolKeep | 31235 | 1 | — | 0480-tools-1.js |
| toolMemo | 31237 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31238 | 1 | — | 0480-tools-1.js |
| itApi | 31239 | 8 | — | 0480-tools-1.js |
| loadCAD | 31248 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31254 | 4 | — | 0480-tools-1.js |
| cadApi | 31258 | 12 | — | 0480-tools-1.js |
| openCAD | 31270 | 4 | — | 0480-tools-1.js |
| pickCad | 31276 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31301 | 8 | — | 0480-tools-1.js |
| cadArrived | 31309 | 26 | — | 0480-tools-1.js |
| loadAR | 31336 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31339 | 4 | — | 0480-tools-1.js |
| arApi | 31345 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31352 | 3 | — | 0480-tools-1.js |
| loadTech | 31358 | 4 | — | 0480-tools-1.js |
| jsonOf | 31362 | 1 | — | 0480-tools-1.js |
| techApi | 31363 | 23 | — | 0480-tools-1.js |
| openTech | 31386 | 3 | — | 0480-tools-1.js |
| addToolLine | 31391 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31404 | 1 | — | 0480-tools-1.js |
| itKindOf | 31409 | 15 | — | 0480-tools-1.js |
| itWork | 31424 | 4 | — | 0480-tools-1.js |
| itPreview | 31429 | 8 | — | 0480-tools-1.js |
| itCommit | 31438 | 8 | — | 0480-tools-1.js |
| updateItBand | 31449 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31465 | 3 | — | 0480-tools-1.js |
| useTool | 31468 | 11 | — | 0480-tools-1.js |
| toolRow | 31479 | 5 | — | 0480-tools-1.js |
| openTools | 31484 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31527 | 2 | — | 0480-tools-1.js |
| PV | 31530 | 23 | — | 0480-tools-1.js |
| PHYS | 31555 | 144 | — | 0480-tools-1.js |
| sigDigits | 31700 | 8 | — | 0480-tools-1.js |
| sigRound | 31710 | 13 | — | 0480-tools-1.js |
| unitShow | 31724 | 1 | — | 0480-tools-1.js |
| supNum | 31725 | 1 | — | 0480-tools-1.js |
| unitDim | 31728 | 8 | — | 0480-tools-1.js |
| physValue | 31738 | 11 | — | 0480-tools-1.js |
| physParse | 31750 | 6 | — | 0480-tools-1.js |
| physSolve | 31757 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31797 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31996 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31997 | 1 | — | 0480-tools-1.js |
| prRng | 32000 | 5 | — | 0480-tools-1.js |
| prGcd | 32005 | 1 | — | 0480-tools-1.js |
| prQ | 32006 | 1 | — | 0480-tools-1.js |
| prQtext | 32007 | 1 | — | 0480-tools-1.js |
| prPoly | 32010 | 9 | — | 0480-tools-1.js |
| prMake | 32020 | 75 | — | 0480-tools-1.js |
| prSteps | 32096 | 1 | — | 0480-tools-1.js |
| prAsk | 32097 | 6 | — | 0480-tools-1.js |
| prAnswer | 32104 | 8 | — | 0480-tools-1.js |
| prParts | 32113 | 7 | — | 0480-tools-1.js |
| prJudge | 32121 | 23 | — | 0480-tools-1.js |
| prHint | 32145 | 11 | — | 0480-tools-1.js |
| prRedo | 32156 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32157 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32158 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32162 | 2 | — | 0480-tools-1.js |
| prIsIT | 32164 | 1 | — | 0480-tools-1.js |
| prSub | 32165 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32166 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32167 | 76 | — | 0480-tools-1.js |
| prAskIT | 32243 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32269 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32281 | 18 | — | 0480-tools-1.js |
| prHintIT | 32300 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32328 | 32 | — | 0480-tools-1.js |
| itGoName | 32476 | 6 | — | 0490-tools-2.js |
| itGo | 32482 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32487 | 23 | — | 0490-tools-2.js |
| openITIndex | 32510 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32524 | 13 | — | 0490-tools-2.js |
| prPrint | 32537 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32547 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32657 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32741 | 1 | — | 0490-tools-2.js |
| cardOf | 32750 | 1 | — | 0490-tools-2.js |
| levelName | 32751 | 1 | — | 0490-tools-2.js |
| openLearn | 32752 | 30 | — | 0490-tools-2.js |
| cardGraph | 32783 | 34 | — | 0490-tools-2.js |
| cardExample | 32820 | 18 | — | 0490-tools-2.js |
| cardSection | 32838 | 1 | — | 0490-tools-2.js |
| symLearned | 32855 | 1 | — | 0490-tools-2.js |
| symDictInto | 32856 | 26 | — | 0490-tools-2.js |
| symExample | 32884 | 5 | — | 0490-tools-2.js |
| symSlider | 32890 | 25 | — | 0490-tools-2.js |
| openSymCard | 32916 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32943 | 33 | — | 0490-tools-2.js |
| openCard | 32977 | 34 | — | 0490-tools-2.js |
| autoArgs | 33012 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33022 | 27 | — | 0490-tools-2.js |
| keyWhere | 33053 | 8 | — | 0490-tools-2.js |
| howShown | 33061 | 1 | — | 0490-tools-2.js |
| howGo | 33062 | 1 | — | 0490-tools-2.js |
| howRow | 33063 | 9 | — | 0490-tools-2.js |
| cardForLine | 33073 | 24 | — | 0490-tools-2.js |
| cardKeys | 33098 | 1 | — | 0490-tools-2.js |
| cardHow | 33103 | 7 | — | 0490-tools-2.js |
| lsE | 33111 | 1 | — | 0490-tools-2.js |
| lsS | 33112 | 1 | — | 0490-tools-2.js |
| lessonFill | 33123 | 10 | — | 0490-tools-2.js |
| prHow | 33134 | 1 | — | 0490-tools-2.js |
| unitSheet | 33137 | 10 | — | 0490-tools-2.js |
| newestLine | 33150 | 1 | — | 0490-tools-2.js |
| openToolId | 33151 | 1 | — | 0490-tools-2.js |
| open3dTry | 33152 | 7 | — | 0490-tools-2.js |
| needLine | 33159 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33160 | 36 | — | 0490-tools-2.js |
| openAppCard | 33196 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33215 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33220 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33228 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33240 | 8 | — | 0500-lists.js |
| openLists | 33248 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33258 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33317 | 2 | — | 0510-result-actions.js |
| copyActs | 33319 | 1 | — | 0510-result-actions.js |
| valueSheet | 33320 | 6 | — | 0510-result-actions.js |
| resultSheet | 33328 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33342 | 7 | — | 0510-result-actions.js |
| keepResult | 33354 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33521 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33723 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33759 | 10 | — | 0520-settings.js |
| fitBar | 33775 | 8 | — | 0520-settings.js |
| fitEntry | 33793 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33809 | 10 | — | 0520-settings.js |
| precisionSheet | 33820 | 14 | — | 0520-settings.js |
| cycle | 33834 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33860 | 5 | — | 0530-about.js |
| shareApp | 33866 | 6 | — | 0530-about.js |
| sendFeedback | 33874 | 9 | — | 0530-about.js |
| openAbout | 33883 | 51 | — | 0530-about.js |
| loadLicenses | 33935 | 10 | — | 0530-about.js |
| openLicenses | 33945 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33975 | 1 | — | 0540-pro.js |
| proPrompt | 33981 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34018 | 5 | — | 0540-pro.js |
| openTerms | 34026 | 1 | — | 0540-pro.js |
| cautionLine | 34032 | 4 | — | 0540-pro.js |
| joinSentences | 34037 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34042 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34054 | 1 | — | 0540-pro.js |
| PRO_LINE | 34056 | 24 | — | 0540-pro.js |
| PRO_INFO | 34081 | 32 | — | 0540-pro.js |
| proFeatures | 34117 | 7 | — | 0540-pro.js |
| proIco | 34147 | 6 | — | 0540-pro.js |
| freeFeatures | 34154 | 6 | — | 0540-pro.js |
| openPro | 34160 | 7 | — | 0540-pro.js |
| proStrip | 34171 | 18 | — | 0540-pro.js |
| fillPro | 34189 | 78 | — | 0540-pro.js |
| buyPro | 34267 | 4 | — | 0540-pro.js |
| restorePro | 34271 | 5 | — | 0540-pro.js |
| proChanged | 34277 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34293 | 30 | — | 0550-export.js |
| plainNumber | 34328 | 4 | — | 0550-export.js |
| clearHistImport | 34340 | 4 | histImport | 0550-export.js |
| importHistory | 34344 | 6 | histImport | 0550-export.js |
| csvContext | 34365 | 6 | — | 0550-export.js |
| readContext | 34371 | 13 | — | 0550-export.js |
| mapSnapshot | 34384 | 1 | — | 0550-export.js |
| fitFormOk | 34389 | 1 | — | 0550-export.js |
| histArith | 34395 | 28 | — | 0550-export.js |
| histValueOk | 34423 | 1 | — | 0550-export.js |
| histDec | 34431 | 1 | — | 0550-export.js |
| histKindCell | 34439 | 1 | — | 0550-export.js |
| histValueCell | 34446 | 1 | — | 0550-export.js |
| histSolFits | 34449 | 9 | — | 0550-export.js |
| histValueFits | 34461 | 21 | — | 0550-export.js |
| histToolFromFile | 34486 | 15 | — | 0550-export.js |
| histKeyExpr | 34502 | 1 | — | 0550-export.js |
| histFromComma | 34504 | 7 | — | 0550-export.js |
| histFromFile | 34515 | 6 | — | 0550-export.js |
| histExprFromFile | 34524 | 4 | — | 0550-export.js |
| histMinute | 34530 | 1 | — | 0550-export.js |
| histFileSame | 34543 | 23 | — | 0550-export.js |
| histAnswerKey | 34569 | 6 | — | 0550-export.js |
| histSameLine | 34578 | 2 | — | 0550-export.js |
| renumberRead | 34584 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34599 | 6 | — | 0550-export.js |
| parseHistoryFile | 34606 | 91 | — | 0550-export.js |
| histCsvKey | 34722 | 1 | — | 0550-export.js |
| readHistoryFile | 34731 | 85 | histPinned | 0550-export.js |
| historyFileText | 34820 | 1 | — | 0550-export.js |
| exportHistory | 34823 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34854 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34859 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34867 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34877 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34883 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34892 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34910 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34940 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34963 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34970 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35005 | 7 | — | 0570-back-pause.js |
| resetKeys | 35016 | 5 | — | 0570-back-pause.js |
| resetSheet | 35021 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35046 | 12 | — | 0570-back-pause.js |
| undoReady | 35060 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35064 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35066 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35069 | 7 | — | 0570-back-pause.js |
| resetAll | 35076 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35106 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35112 | 10 | — | 0570-back-pause.js |
| resetUndo | 35122 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35182 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35191 | 4 | — | 0570-back-pause.js |
| plainObj | 35195 | 1 | — | 0570-back-pause.js |
| keptInner | 35197 | 1 | — | 0570-back-pause.js |
| nameOk | 35199 | 1 | — | 0570-back-pause.js |
| textOk | 35200 | 1 | — | 0570-back-pause.js |
| defVarOk | 35201 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35202 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35205 | 2 | — | 0570-back-pause.js |
| backupValue | 35208 | 53 | — | 0570-back-pause.js |
| backupCheck | 35264 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35313 | 4 | — | 0570-back-pause.js |
| utf8Size | 35338 | 10 | — | 0570-back-pause.js |
| megabytes | 35348 | 1 | — | 0570-back-pause.js |
| groupedInt | 35349 | 1 | — | 0570-back-pause.js |
| backupOver | 35351 | 35 | — | 0570-back-pause.js |
| backupData | 35387 | 23 | — | 0570-back-pause.js |
| backupExport | 35410 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35447 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35461 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35479 | 13 | — | 0570-back-pause.js |
| backupArrived | 35493 | 7 | — | 0570-back-pause.js |
| backupSheet | 35501 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35531 | 12 | — | 0570-back-pause.js |
| backupApply | 35543 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35591 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35592 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35625 | 3 | — | 0580-boot.js |
| activeSkin | 35628 | 1 | — | 0580-boot.js |
| skinFace | 35630 | 6 | — | 0580-boot.js |
| openSettingAt | 35637 | 8 | — | 0580-boot.js |
| openThemes | 35646 | 5 | — | 0580-boot.js |
| closeSkinTip | 35656 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35657 | 21 | skinTip | 0580-boot.js |
| tellBars | 35681 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35691 | 7 | — | 0580-boot.js |
| addKeyHint | 35699 | 4 | — | 0580-boot.js |
| syncKeyHints | 35703 | 6 | — | 0580-boot.js |
| fitKeyHints | 35711 | 13 | — | 0580-boot.js |
| applyTheme | 35725 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35756 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35780 | 20 | — | 0580-boot.js |
| chooseLanguage | 35803 | 5 | — | 0580-boot.js |
| langAutoLabel | 35809 | 5 | — | 0580-boot.js |
| langAutoNote | 35814 | 1 | — | 0580-boot.js |
| setLanguage | 35815 | 25 | — | 0580-boot.js |
| boot | 35864 | 28 | — | 0580-boot.js |
| startupMark | 35897 | 8 | — | 0580-boot.js |
| startEngine | 35905 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
