# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 36,711、ページの関数の一番上の関数 1,608、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22851 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30658 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29687 | 671 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 24236 | 520 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22595 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5222 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 27545 | 217 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25664 | 212 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| openSettings | 34199 | 205 | settings | 0520-settings.js |
| curveSolidShape | 16407 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| buildConverter | 31410 | 201 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openPlot | 13526 | 200 | sliders (1.15.0) | 0190-sliders.js |
| openProfileTool | 24881 | 196 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| liquidPaint | 21681 | 195 | 3D plot | 0310-3d-plot-3.js |
| openPhysicsTool | 32448 | 193 | tools | 0480-tools-1.js |
| openWhole | 8977 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 19000 | 182 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20674 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19765 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16630 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 21473 | 161 | 3D plot | 0300-3d-plot-2.js |
| notePasteRead | 29287 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| applyHistEdit | 11295 | 153 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| openDefs | 25973 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 32206 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 17195 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 16152 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| revShells | 15906 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 14206 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 21147 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11457 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1597 | 7 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2586 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27779 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1471 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10729 | 37 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1604 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2092 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2327 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 26146 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 8113 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2551 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 26274 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29560 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1601 | 47 | 2 | keepLine, releaseKept |
| histSel | 1579 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1606 | 7 | 2 | liveCell, liveCellOff |
| page | 1888 | 7 | 2 | setPage, settingsChanged |
| sugData | 12382 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 36338 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1579 | 4 | 2 | closeNews, showNews |
| memory | 1581 | 4 | 2 | memAdd, memOp |
| fromBand | 1607 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 504 | 3 | 2 | ansAgain, ansBack |
| committing | 5199 | 3 | 2 | commit, commitWork |
| stopping | 5199 | 3 | 2 | commit, commitWork |
| skinTip | 36403 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1579 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1606 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1677 | 2 | 2 | autoFold, foldKeys |
| refitT | 675 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 756 | 1 | 2 | openSettings, saveSettings |
| livePending | 1605 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5199 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11828 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 12382 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 35025 | 1 | 2 | clearHistImport, importHistory |
| S | 724 | 79 | 1 | openSettings |
| NF | 795 | 45 | 1 | applyNumFmt |
| commaMode | 795 | 35 | 1 | applyNumFmt |
| engineReady | 3214 | 11 | 1 | startEngine |
| ansNos | 1488 | 8 | 1 | setAnsNos |
| PRO | 1038 | 6 | 1 | proChanged |
| keysFolded | 2136 | 6 | 1 | foldKeys |
| dualKeys | 2092 | 5 | 1 | applyDualKeys |
| histTouching | 1620 | 4 | 1 | histTouchEnd |
| rpnKeys | 2047 | 4 | 1 | buildKeypad |
| digitsSeen | 26989 | 4 | 1 | digitsMark |
| histReveal | 1610 | 3 | 1 | revealHistLine |
| pinch | 1737 | 3 | 1 | bindPinch |
| engineName | 34538 | 3 | 1 | startEngine |
| toastTimer | 341 | 2 | 1 | toast |
| ansFromPage | 514 | 2 | 1 | setAnsFromPage |
| liveRes | 1605 | 2 | 1 | showPreview |
| progEl | 2264 | 2 | 1 | progBand |
| previewTimer | 3214 | 2 | 1 | exprChanged |
| busyTimer | 5199 | 2 | 1 | commitWork |
| flashTimer | 5493 | 2 | 1 | flashRecorded |
| heldTimer | 356 | 1 | 1 | heldNote |
| fitScales | 675 | 1 | 1 | applyTextSize |

## 部分ごとの関数


### helpers

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| tr | 331 | 1 | — | 0020-helpers.js |
| trf | 334 | 1 | — | 0020-helpers.js |
| vibrate | 339 | 1 | — | 0020-helpers.js |
| toast | 344 | 10 | toastTimer | 0020-helpers.js |
| heldNote | 357 | 5 | heldTimer | 0020-helpers.js |
| hideToast | 362 | 4 | — | 0020-helpers.js |
| copyText | 368 | 4 | — | 0020-helpers.js |
| openUrl | 372 | 4 | — | 0020-helpers.js |
| manualLang | 386 | 1 | — | 0020-helpers.js |
| manualUrl | 387 | 1 | — | 0020-helpers.js |
| manualPdf | 388 | 1 | — | 0020-helpers.js |
| loadManual | 389 | 11 | — | 0020-helpers.js |
| openManualWeb | 401 | 4 | — | 0020-helpers.js |
| openManual | 406 | 13 | — | 0020-helpers.js |
| renderManual | 419 | 32 | — | 0020-helpers.js |
| manualGo | 451 | 6 | — | 0020-helpers.js |

### bridge

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| setAnsFromPage | 520 | 1 | ansFromPage | 0030-bridge.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| textMax | 653 | 1 | — | 0040-settings.js |
| clampText | 654 | 1 | — | 0040-settings.js |
| textFactor | 655 | 1 | — | 0040-settings.js |
| textScale | 656 | 1 | — | 0040-settings.js |
| histScale | 657 | 1 | — | 0040-settings.js |
| wrapMode | 665 | 1 | — | 0040-settings.js |
| wrapChars | 666 | 1 | — | 0040-settings.js |
| applyWrap | 667 | 5 | — | 0040-settings.js |
| applyTextSize | 676 | 16 | fitScales, refitT | 0040-settings.js |
| refitLines | 692 | 5 | refitT | 0040-settings.js |
| setTextFactor | 699 | 8 | — | 0040-settings.js |
| saveSettings | 757 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 777 | 4 | — | 0050-number-format.js |
| localeFormat | 784 | 11 | — | 0050-number-format.js |
| groupLike | 802 | 14 | — | 0050-number-format.js |
| applyNumFmt | 817 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 847 | 13 | — | 0050-number-format.js |
| isDigit | 860 | 1 | — | 0050-number-format.js |
| ungroupDots | 866 | 4 | — | 0050-number-format.js |
| toInternal | 870 | 10 | — | 0050-number-format.js |
| toDisplay | 881 | 8 | — | 0050-number-format.js |
| mathSource | 905 | 13 | — | 0050-number-format.js |
| commaMath | 919 | 17 | — | 0050-number-format.js |
| decSign | 937 | 1 | — | 0050-number-format.js |
| digitSpaces | 949 | 22 | — | 0050-number-format.js |
| groupedRun | 974 | 11 | — | 0050-number-format.js |
| inverseProblem | 988 | 5 | — | 0050-number-format.js |
| formatProblem | 994 | 32 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 1039 | 8 | — | 0060-pro.js |
| proOffered | 1047 | 1 | — | 0060-pro.js |
| hasPro | 1048 | 1 | — | 0060-pro.js |
| proGate | 1119 | 6 | — | 0060-pro.js |
| maxPrecision | 1125 | 1 | — | 0060-pro.js |
| try3dLeft | 1135 | 4 | — | 0060-pro.js |
| can3d | 1139 | 1 | — | 0060-pro.js |
| may3d | 1141 | 1 | — | 0060-pro.js |
| open3dOk | 1143 | 6 | — | 0060-pro.js |
| startTry3d | 1149 | 6 | — | 0060-pro.js |
| endTry3d | 1156 | 7 | — | 0060-pro.js |
| showTry3d | 1163 | 1 | — | 0060-pro.js |
| trycadLeft | 1168 | 1 | — | 0060-pro.js |
| trycadMark | 1172 | 1 | — | 0060-pro.js |
| trycadWasOn | 1173 | 1 | — | 0060-pro.js |
| cadOk | 1174 | 12 | — | 0060-pro.js |
| endTrycad | 1186 | 6 | — | 0060-pro.js |
| left3d | 1194 | 6 | — | 0060-pro.js |
| reviewApi | 1224 | 4 | — | 0060-pro.js |
| reviewRec | 1228 | 1 | — | 0060-pro.js |
| installTime | 1236 | 6 | — | 0060-pro.js |
| reviewWhy | 1243 | 22 | — | 0060-pro.js |
| reviewMoment | 1266 | 6 | — | 0060-pro.js |
| askReview | 1272 | 6 | — | 0060-pro.js |
| reviewNote | 1278 | 1 | — | 0060-pro.js |
| noteUse | 1284 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1289 | 9 | — | 0060-pro.js |
| reviewDone | 1299 | 7 | — | 0060-pro.js |
| decimalsOnly | 1313 | 1 | — | 0060-pro.js |
| optsFor | 1314 | 4 | — | 0060-pro.js |
| addNotes | 1321 | 4 | — | 0060-pro.js |
| exactBeside | 1328 | 4 | — | 0060-pro.js |
| plainerForms | 1332 | 16 | — | 0060-pro.js |
| engineOpts | 1348 | 7 | — | 0060-pro.js |
| timeLimit | 1378 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1396 | 14 | — | 0070-history.js |
| histLineCheck | 1436 | 16 | — | 0070-history.js |
| validAnsNo | 1452 | 1 | — | 0070-history.js |
| histNoOf | 1470 | 1 | — | 0070-history.js |
| numberLines | 1473 | 6 | histNo | 0070-history.js |
| ansSkip | 1487 | 1 | — | 0070-history.js |
| setAnsNos | 1496 | 4 | ansNos | 0070-history.js |
| ansOf | 1502 | 13 | — | 0070-history.js |
| ansFollowHistory | 1517 | 12 | — | 0070-history.js |
| ansNowIndex | 1530 | 6 | — | 0070-history.js |
| toAsk | 1551 | 1 | — | 0070-history.js |
| askUses | 1552 | 16 | — | 0070-history.js |
| saveHistoryNow | 1569 | 1 | — | 0070-history.js |
| trimHistory | 1572 | 6 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1631 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1637 | 1 | — | 0080-elements-1.js |
| histUser | 1638 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1639 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1665 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1680 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1691 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1713 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1719 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1738 | 1 | — | 0080-elements-1.js |
| pinchApply | 1741 | 9 | — | 0080-elements-1.js |
| freezeLong | 1754 | 9 | — | 0080-elements-1.js |
| thawLong | 1763 | 1 | — | 0080-elements-1.js |
| bindPinch | 1764 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1874 | 1 | — | 0080-elements-1.js |
| makeKey | 1913 | 44 | — | 0080-elements-1.js |
| bindPress | 1960 | 26 | — | 0080-elements-1.js |
| openVarPop | 1989 | 14 | — | 0080-elements-1.js |
| closeVarPop | 2003 | 1 | — | 0080-elements-1.js |
| symPage | 2007 | 23 | — | 0080-elements-1.js |
| symFields | 2031 | 13 | — | 0080-elements-1.js |
| buildKeypad | 2048 | 39 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2094 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2117 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2118 | 12 | — | 0080-elements-1.js |
| foldKeys | 2137 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2153 | 35 | — | 0080-elements-1.js |
| setPage | 2188 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2201 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2214 | 9 | — | 0080-elements-1.js |
| progOn | 2234 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2235 | 4 | — | 0080-elements-1.js |
| progType | 2240 | 7 | — | 0080-elements-1.js |
| progInt | 2248 | 5 | — | 0080-elements-1.js |
| progParts | 2253 | 11 | — | 0080-elements-1.js |
| progBand | 2265 | 10 | progEl | 0080-elements-1.js |
| progSave | 2275 | 1 | — | 0080-elements-1.js |
| rpnClean | 2291 | 9 | — | 0080-elements-1.js |
| rpnItem | 2301 | 8 | — | 0080-elements-1.js |
| rpnLine | 2310 | 1 | — | 0080-elements-1.js |
| rpnFill | 2312 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2319 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2326 | 1 | — | 0080-elements-1.js |
| rpnSave | 2328 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2329 | 1 | — | 0080-elements-1.js |
| rpnKey | 2333 | 7 | — | 0080-elements-1.js |
| rpnArg | 2343 | 14 | — | 0080-elements-1.js |
| rpnWork | 2360 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2370 | 1 | — | 0080-elements-1.js |
| rpnTake | 2371 | 15 | — | 0080-elements-1.js |
| rpnOp | 2386 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2411 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2422 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2433 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2439 | 7 | — | 0080-elements-1.js |
| rpnShown | 2450 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2463 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2494 | 6 | — | 0080-elements-1.js |
| progRefresh | 2501 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2506 | 37 | — | 0080-elements-1.js |
| offerUndo | 2552 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2557 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2575 | 8 | — | 0080-elements-1.js |
| tgt | 2587 | 1 | — | 0080-elements-1.js |
| targetChanged | 2588 | 1 | — | 0080-elements-1.js |
| boxSelected | 2590 | 1 | — | 0080-elements-1.js |
| insert | 2591 | 32 | — | 0080-elements-1.js |
| naturalKey | 2628 | 17 | — | 0080-elements-1.js |
| naturalMove | 2647 | 11 | — | 0080-elements-1.js |
| mlOn | 2665 | 1 | — | 0080-elements-1.js |
| mlSetup | 2676 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2705 | 1 | — | 0080-elements-1.js |
| mlFromField | 2708 | 12 | — | 0080-elements-1.js |
| mlChanged | 2721 | 12 | — | 0080-elements-1.js |
| mlWords | 2734 | 5 | — | 0080-elements-1.js |
| mlTeX | 2744 | 15 | — | 0080-elements-1.js |
| mlInsert | 2760 | 11 | — | 0080-elements-1.js |
| mlAction | 2772 | 9 | — | 0080-elements-1.js |
| action | 2781 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2871 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2989 | 14 | — | 0080-elements-1.js |
| autosize | 3003 | 19 | — | 0080-elements-1.js |
| wrapScroll | 3025 | 7 | — | 0080-elements-1.js |
| wrapWidth | 3032 | 15 | — | 0080-elements-1.js |
| revealX | 3047 | 15 | — | 0080-elements-1.js |
| focusExpr | 3062 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3080 | 19 | — | 0085-key-tabs-fit.js |
| KM_NAMES | 3119 | 1 | — | 0086-key-modes.js |
| kmParen | 3121 | 6 | — | 0086-key-modes.js |
| KM_KEYS | 3127 | 5 | — | 0086-key-modes.js |
| kmPlace | 3134 | 4 | — | 0086-key-modes.js |
| kmBuild | 3138 | 15 | — | 0086-key-modes.js |
| kmSet | 3153 | 4 | — | 0086-key-modes.js |
| kmSync | 3158 | 18 | — | 0086-key-modes.js |
| kmLeave | 3177 | 1 | — | 0086-key-modes.js |
| normalizeJa | 3181 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3197 | 7 | — | 0090-elements-2.js |
| normalizeField | 3204 | 7 | — | 0090-elements-2.js |
| noteField | 3221 | 9 | — | 0090-elements-2.js |
| stepField | 3230 | 13 | — | 0090-elements-2.js |
| syncTyping | 3245 | 1 | — | 0090-elements-2.js |
| exprChanged | 3246 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3267 | 1 | — | 0090-elements-2.js |
| updateMathView | 3271 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3301 | 8 | — | 0090-elements-2.js |
| mathMarks | 3312 | 9 | — | 0090-elements-2.js |
| naturalSource | 3324 | 8 | — | 0090-elements-2.js |
| revealAt | 3332 | 10 | — | 0090-elements-2.js |
| revealIn | 3343 | 5 | — | 0090-elements-2.js |
| inputNotes | 3381 | 86 | — | 0090-elements-2.js |
| withNotes | 3468 | 10 | — | 0090-elements-2.js |
| previewFor | 3480 | 26 | — | 0090-elements-2.js |
| previewAnswer | 3507 | 9 | — | 0090-elements-2.js |
| previewRefs | 3519 | 9 | — | 0090-elements-2.js |
| runPreview | 3528 | 30 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3564 | 16 | — | 0090-elements-2.js |
| shownText | 3581 | 6 | — | 0090-elements-2.js |
| displayResult | 3587 | 6 | — | 0090-elements-2.js |
| copyResultText | 3595 | 5 | — | 0090-elements-2.js |
| latexOf | 3603 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3637 | 20 | — | 0090-elements-2.js |
| ungroupText | 3659 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3665 | 4 | — | 0090-elements-2.js |
| resultText | 3669 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3680 | 40 | — | 0090-elements-2.js |
| supText | 3733 | 1 | — | 0090-elements-2.js |
| topApprox | 3735 | 13 | — | 0090-elements-2.js |
| resultLines | 3749 | 7 | — | 0090-elements-2.js |
| hasUnits | 3757 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3763 | 7 | — | 0090-elements-2.js |
| numberNodes | 3773 | 41 | — | 0090-elements-2.js |
| plainInto | 3815 | 14 | — | 0090-elements-2.js |
| groupText | 3835 | 14 | — | 0090-elements-2.js |
| mathWords | 3853 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3917 | 8 | — | 0090-elements-2.js |
| mjRedraw | 3948 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3985 | 7 | — | 0090-elements-2.js |
| showResult | 3992 | 20 | — | 0090-elements-2.js |
| showReply | 4012 | 1 | — | 0090-elements-2.js |
| fitLines | 4015 | 27 | — | 0090-elements-2.js |
| isMathWord | 4045 | 1 | — | 0090-elements-2.js |
| mathResult | 4048 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4189 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4190 | 6 | — | 0090-elements-2.js |
| endsOpen | 4197 | 1 | — | 0090-elements-2.js |
| localMessage | 4198 | 13 | — | 0090-elements-2.js |
| sayable | 4219 | 1 | — | 0090-elements-2.js |
| POLE | 4220 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4221 | 1 | — | 0090-elements-2.js |
| typedCall | 4223 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4234 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4247 | 1 | — | 0100-giac-1.js |
| casKind | 4248 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4267 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4279 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4289 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4299 | 10 | — | 0100-giac-1.js |
| casHint | 4310 | 13 | — | 0100-giac-1.js |
| casLoad | 4326 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4330 | 9 | — | 0100-giac-1.js |
| casFailText | 4341 | 1 | — | 0100-giac-1.js |
| casPlain | 4348 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4349 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4354 | 6 | — | 0100-giac-1.js |
| casSame | 4362 | 5 | — | 0100-giac-1.js |
| casNum | 4383 | 6 | — | 0100-giac-1.js |
| casClose | 4391 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4396 | 1 | — | 0100-giac-1.js |
| listOf | 4397 | 1 | — | 0100-giac-1.js |
| casCheck | 4398 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4506 | 5 | — | 0100-giac-1.js |
| casDefinite | 4516 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4568 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4600 | 23 | — | 0100-giac-1.js |
| topSplit | 4624 | 9 | — | 0100-giac-1.js |
| casAngled | 4639 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4645 | 12 | — | 0100-giac-1.js |
| casTry | 4657 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4792 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4811 | 65 | — | 0100-giac-1.js |
| topArgs | 4877 | 10 | — | 0100-giac-1.js |
| engineForm | 4891 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4892 | 75 | — | 0100-giac-1.js |
| exactAgain | 4978 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4989 | 31 | — | 0100-giac-1.js |
| QUANTITY | 5026 | 15 | — | 0100-giac-1.js |
| quantityName | 5041 | 1 | — | 0100-giac-1.js |
| dimText | 5043 | 12 | — | 0100-giac-1.js |
| mismatchNote | 5055 | 4 | — | 0100-giac-1.js |
| showUnitLine | 5060 | 25 | — | 0100-giac-1.js |
| showPreview | 5093 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 5105 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 5106 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 5107 | 36 | — | 0100-giac-1.js |
| inchHint | 5146 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 5157 | 1 | — | 0100-giac-1.js |
| symbolNote | 5160 | 20 | — | 0100-giac-1.js |
| inchNote | 5180 | 11 | — | 0100-giac-1.js |
| cutMessage | 5192 | 6 | — | 0100-giac-1.js |
| commit | 5210 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5222 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5487 | 1 | — | 0100-giac-1.js |
| keptStale | 5488 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5490 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5494 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5501 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5545 | 19 | — | 0100-giac-1.js |
| releaseKept | 5566 | 31 | kept | 0100-giac-1.js |
| keptCut | 5603 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5651 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5675 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5685 | 16 | — | 0100-giac-1.js |
| definitionMade | 5701 | 27 | — | 0100-giac-1.js |
| setInput | 5728 | 8 | — | 0100-giac-1.js |
| hasAns | 5742 | 1 | — | 0110-giac-2.js |
| ansResolved | 5743 | 13 | — | 0110-giac-2.js |
| ansAgain | 5761 | 22 | ansLater | 0110-giac-2.js |
| nativeFailed | 5785 | 7 | — | 0110-giac-2.js |
| announce | 5816 | 7 | — | 0110-giac-2.js |
| formBoxes | 5849 | 1 | — | 0110-giac-2.js |
| cfRow | 5851 | 1 | — | 0110-giac-2.js |
| cfCol | 5852 | 1 | — | 0110-giac-2.js |
| cfOp | 5853 | 1 | — | 0110-giac-2.js |
| cfBig | 5854 | 1 | — | 0110-giac-2.js |
| cfT | 5855 | 1 | — | 0110-giac-2.js |
| cfLbl | 5856 | 1 | — | 0110-giac-2.js |
| textWidth | 5956 | 1 | — | 0110-giac-2.js |
| cfTeX | 5958 | 1 | — | 0110-giac-2.js |
| renderTeX | 5959 | 4 | — | 0110-giac-2.js |
| scanBox | 5967 | 11 | — | 0110-giac-2.js |
| boxText | 5979 | 5 | — | 0110-giac-2.js |
| isName | 5984 | 1 | — | 0110-giac-2.js |
| asUnknown | 5987 | 5 | — | 0110-giac-2.js |
| formUnknown | 5995 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5997 | 9 | — | 0110-giac-2.js |
| formVar | 6007 | 5 | — | 0110-giac-2.js |
| formValue | 6012 | 10 | — | 0110-giac-2.js |
| eqNames | 6023 | 4 | — | 0110-giac-2.js |
| countEq | 6027 | 1 | — | 0110-giac-2.js |
| formProblems | 6029 | 36 | — | 0110-giac-2.js |
| formMissing | 6066 | 9 | — | 0110-giac-2.js |
| openForm | 6076 | 123 | editTarget | 0110-giac-2.js |
| makeFormBox | 6199 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6261 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6285 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6335 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6339 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6374 | 7 | — | 0110-giac-2.js |
| showCellPos | 6381 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6386 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6414 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6424 | 1 | — | 0110-giac-2.js |
| buildEquations | 6425 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6459 | 2 | — | 0110-giac-2.js |
| removeEquation | 6461 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6472 | 6 | — | 0110-giac-2.js |
| eqSide | 6479 | 5 | — | 0110-giac-2.js |
| solveExpr | 6484 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6498 | 4 | — | 0110-giac-2.js |
| closeForm | 6502 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6514 | 4 | — | 0110-giac-2.js |
| focusBox | 6521 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6530 | 11 | — | 0110-giac-2.js |
| formEnter | 6544 | 17 | — | 0110-giac-2.js |
| formChanged | 6561 | 67 | — | 0110-giac-2.js |
| revealResult | 6632 | 14 | — | 0110-giac-2.js |
| formInsert | 6647 | 17 | — | 0110-giac-2.js |
| formCalculate | 6664 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6697 | 8 | — | 0110-giac-2.js |
| formRestore | 6705 | 8 | — | 0110-giac-2.js |
| formRemember | 6714 | 19 | — | 0110-giac-2.js |
| keepDraft | 6736 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6741 | 5 | — | 0110-giac-2.js |
| formStep | 6747 | 14 | — | 0110-giac-2.js |
| formClear | 6761 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6772 | 23 | — | 0110-giac-2.js |
| matrixCells | 6796 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6806 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6819 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6836 | 11 | — | 0110-giac-2.js |
| pasteValue | 6849 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6857 | 10 | — | 0110-giac-2.js |
| pastedValues | 6868 | 12 | — | 0110-giac-2.js |
| pasteText | 6882 | 6 | — | 0110-giac-2.js |
| clipApi | 6891 | 1 | — | 0110-giac-2.js |
| clipShow | 6894 | 4 | — | 0110-giac-2.js |
| clipLook | 6898 | 8 | — | 0110-giac-2.js |
| clipPaste | 6906 | 11 | — | 0110-giac-2.js |
| pasteChoice | 6919 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6986 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6995 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 7024 | 27 | — | 0110-giac-2.js |
| parseBlock | 7051 | 17 | — | 0110-giac-2.js |
| formPaste | 7068 | 42 | — | 0110-giac-2.js |
| splitTop | 7112 | 11 | — | 0110-giac-2.js |
| formFromExpr | 7123 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 7166 | 8 | — | 0110-giac-2.js |
| hasX | 7180 | 1 | — | 0110-giac-2.js |
| hasVar | 7181 | 1 | — | 0110-giac-2.js |
| r6 | 7182 | 1 | — | 0110-giac-2.js |
| eqVars | 7183 | 4 | — | 0110-giac-2.js |
| formGraphable | 7187 | 19 | — | 0110-giac-2.js |
| resultNumbers | 7207 | 11 | — | 0110-giac-2.js |
| around | 7218 | 1 | — | 0110-giac-2.js |
| pairText | 7219 | 1 | — | 0110-giac-2.js |
| formGraph | 7220 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7304 | 11 | — | 0120-giac-3.js |
| plotSystem | 7316 | 15 | — | 0120-giac-3.js |
| matrixRows | 7342 | 15 | — | 0120-giac-3.js |
| graphRoute | 7357 | 32 | — | 0120-giac-3.js |
| graphOf | 7389 | 23 | — | 0120-giac-3.js |
| graphLabel | 7413 | 2 | — | 0120-giac-3.js |
| plottable | 7420 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7429 | 1 | — | 0120-giac-3.js |
| beforeClose | 7431 | 4 | — | 0120-giac-3.js |
| selectBox | 7437 | 17 | — | 0120-giac-3.js |
| firstPart | 7456 | 5 | — | 0120-giac-3.js |
| referenceParts | 7474 | 1 | — | 0120-giac-3.js |
| referenceText | 7475 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7476 | 1 | — | 0120-giac-3.js |
| lineRefs | 7478 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7479 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7501 | 16 | — | 0120-giac-3.js |
| rowValue | 7547 | 7 | — | 0120-giac-3.js |
| insertText | 7557 | 7 | — | 0120-giac-3.js |
| wrapValue | 7564 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7578 | 7 | — | 0120-giac-3.js |
| roundHowText | 7586 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7592 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7617 | 4 | — | 0120-giac-3.js |
| halfUlp | 7622 | 5 | — | 0120-giac-3.js |
| keptValue | 7634 | 7 | — | 0120-giac-3.js |
| applyUnc | 7643 | 10 | — | 0120-giac-3.js |
| settlePM | 7657 | 1 | — | 0120-giac-3.js |
| settleUnc | 7662 | 21 | — | 0120-giac-3.js |
| pmRight | 7701 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7702 | 1 | — | 0120-giac-3.js |
| lossKind | 7703 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7718 | 1 | — | 0120-giac-3.js |
| lossFound | 7721 | 17 | — | 0120-giac-3.js |
| settleLoss | 7740 | 31 | — | 0120-giac-3.js |
| lossPreview | 7773 | 6 | — | 0120-giac-3.js |
| decParts | 7781 | 6 | — | 0120-giac-3.js |
| sigDigits | 7788 | 1 | — | 0120-giac-3.js |
| roundSig | 7790 | 12 | — | 0120-giac-3.js |
| decAgree | 7803 | 7 | — | 0120-giac-3.js |
| curPrecision | 7811 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7815 | 1 | — | 0120-giac-3.js |
| ansBack | 7831 | 10 | ansLater | 0120-giac-3.js |
| isSure | 7849 | 1 | — | 0120-giac-3.js |
| bigGet | 7855 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7858 | 1 | — | 0120-giac-3.js |
| bigTried | 7859 | 1 | — | 0120-giac-3.js |
| hpGet | 7860 | 1 | — | 0120-giac-3.js |
| selUnc | 7864 | 5 | — | 0120-giac-3.js |
| lineUsable | 7870 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7872 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7876 | 5 | — | 0120-giac-3.js |
| refApprox | 7882 | 12 | — | 0120-giac-3.js |
| refineRefs | 7898 | 31 | — | 0120-giac-3.js |
| askExact | 7935 | 6 | — | 0120-giac-3.js |
| sameAsShown | 7942 | 8 | — | 0120-giac-3.js |
| knowSure | 7952 | 17 | — | 0120-giac-3.js |
| sureRefs | 7970 | 1 | — | 0120-giac-3.js |
| lineAgain | 7976 | 1 | — | 0120-giac-3.js |
| bigExact | 7977 | 29 | — | 0120-giac-3.js |
| endsWithValue | 8019 | 11 | — | 0120-giac-3.js |
| startsWithValue | 8031 | 6 | — | 0120-giac-3.js |
| isFunctionName | 8037 | 4 | — | 0120-giac-3.js |
| insertResult | 8042 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 8080 | 9 | — | 0120-giac-3.js |
| dropTapMark | 8089 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 8091 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 8097 | 1 | — | 0120-giac-3.js |
| paintTapMark | 8098 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 8106 | 1 | — | 0120-giac-3.js |
| renderHistory | 8114 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 8153 | 4 | — | 0120-giac-3.js |
| drawOlder | 8157 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 8172 | 1 | — | 0120-giac-3.js |
| prettyExpr | 8176 | 12 | — | 0120-giac-3.js |
| historyItem | 8189 | 61 | — | 0120-giac-3.js |
| fitResultBox | 8252 | 21 | — | 0120-giac-3.js |
| fitMatrices | 8278 | 16 | — | 0120-giac-3.js |
| oneItems | 8300 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8301 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8302 | 11 | — | 0120-giac-3.js |
| oneLines | 8313 | 14 | — | 0120-giac-3.js |
| edgeFade | 8329 | 6 | — | 0120-giac-3.js |
| fadeSel | 8339 | 1 | — | 0120-giac-3.js |
| fadesIn | 8340 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8353 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8362 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8388 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8439 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8440 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8448 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8482 | 92 | — | 0120-giac-3.js |
| functionOfX | 8577 | 8 | — | 0120-giac-3.js |
| outerParens | 8586 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8605 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8664 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8674 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8684 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8697 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8701 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8713 | 10 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8726 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8729 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8749 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8755 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8756 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8763 | 25 | — | 0130-next-steps-and-details-1.js |
| vtAsk | 8792 | 1 | — | 0130-next-steps-and-details-1.js |
| vtShown | 8793 | 4 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8797 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8817 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8930 | 40 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8977 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 9166 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 9231 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 9263 | 21 | — | 0130-next-steps-and-details-1.js |
| rowActions | 9284 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10396 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10408 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10431 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10434 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10438 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10455 | 1 | — | 0140-next-steps-and-details-2.js |
| stepKeepOpts | 10459 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10460 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10472 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10483 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10545 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10584 | 128 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10713 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10755 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10762 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10763 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10776 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10777 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10778 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10784 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10810 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10818 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10884 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10926 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10935 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10944 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10953 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10963 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10977 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10993 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10998 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 11010 | 1 | — | 0150-a-line-of-the.js |
| escRe | 11011 | 1 | — | 0150-a-line-of-the.js |
| usesName | 11012 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 11014 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 11017 | 1 | — | 0150-a-line-of-the.js |
| askUsesOf | 11024 | 8 | — | 0150-a-line-of-the.js |
| mayHide | 11036 | 1 | — | 0150-a-line-of-the.js |
| fillUses | 11037 | 1 | — | 0150-a-line-of-the.js |
| usesNow | 11039 | 6 | — | 0150-a-line-of-the.js |
| refsAt | 11048 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 11051 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 11062 | 1 | — | 0150-a-line-of-the.js |
| withAns | 11063 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 11080 | 12 | — | 0150-a-line-of-the.js |
| ownAns | 11096 | 11 | — | 0150-a-line-of-the.js |
| memValue | 11111 | 7 | — | 0150-a-line-of-the.js |
| snapEntry | 11125 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 11126 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 11128 | 42 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 11175 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 11193 | 8 | — | 0150-a-line-of-the.js |
| dependentsOf | 11201 | 18 | — | 0150-a-line-of-the.js |
| isAnsNow | 11222 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 11223 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 11234 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 11247 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 11281 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 11295 | 153 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11449 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11458 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11476 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11485 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11506 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11512 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11533 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11539 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11549 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11564 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11596 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11601 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11640 | 15 | undoText | 0150-a-line-of-the.js |
| layers | 11669 | 17 | — | 0150-a-line-of-the.js |
| panel | 11688 | 39 | — | 0150-a-line-of-the.js |
| pinAnswer | 11733 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11800 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11808 | 13 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11829 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11834 | 14 | — | 0160-examples.js |
| runStarter | 11848 | 6 | nextOpts | 0160-examples.js |
| useExample | 11998 | 5 | — | 0160-examples.js |
| openExamples | 12003 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 12037 | 30 | — | 0170-catalogs.js |
| addRegionCurrency | 12073 | 7 | — | 0170-catalogs.js |
| catName | 12117 | 1 | — | 0170-catalogs.js |
| openCatalog | 12236 | 73 | — | 0170-catalogs.js |
| localName | 12314 | 6 | — | 0170-catalogs.js |
| catalogRow | 12320 | 33 | — | 0170-catalogs.js |
| functionTemplate | 12355 | 11 | — | 0170-catalogs.js |
| useItem | 12366 | 5 | — | 0170-catalogs.js |
| unitText | 12408 | 5 | — | 0170-catalogs.js |
| loadSugData | 12413 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 12420 | 26 | sugData | 0170-catalogs.js |
| sugContext | 12448 | 16 | — | 0170-catalogs.js |
| lookupUnit | 12464 | 15 | — | 0170-catalogs.js |
| unitsIn | 12481 | 14 | — | 0170-catalogs.js |
| unitNote | 12495 | 1 | — | 0170-catalogs.js |
| conversionChips | 12497 | 13 | — | 0170-catalogs.js |
| nameChips | 12512 | 40 | — | 0170-catalogs.js |
| unitCategory | 12553 | 4 | — | 0170-catalogs.js |
| showSuggest | 12557 | 11 | — | 0170-catalogs.js |
| applySuggest | 12569 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12590 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12632 | 62 | — | 0170-catalogs.js |
| argContext | 12700 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12718 | 32 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12754 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12782 | 1 | — | 0180-plot.js |
| topParts | 12784 | 12 | — | 0180-plot.js |
| topEquals | 12797 | 9 | — | 0180-plot.js |
| lineItems | 12809 | 28 | — | 0180-plot.js |
| equal2dKey | 12841 | 1 | — | 0180-plot.js |
| equal2dFor | 12842 | 9 | — | 0180-plot.js |
| plotItems | 12851 | 7 | — | 0180-plot.js |
| itemDefines | 12861 | 1 | — | 0180-plot.js |
| boxKind | 12875 | 1 | — | 0180-plot.js |
| tRange | 12877 | 1 | — | 0180-plot.js |
| sampleCurve | 12879 | 27 | — | 0180-plot.js |
| marchCells | 12908 | 48 | — | 0180-plot.js |
| gridAxis | 12956 | 1 | — | 0180-plot.js |
| computeImplicit | 12958 | 50 | — | 0180-plot.js |
| implicitWindow | 13009 | 8 | — | 0180-plot.js |
| shownExpr | 13020 | 1 | — | 0180-plot.js |
| setItems | 13021 | 29 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 13062 | 1 | — | 0190-sliders.js |
| sliderLetters | 13064 | 13 | — | 0190-sliders.js |
| withSliders | 13078 | 4 | — | 0190-sliders.js |
| sliderOf | 13085 | 9 | — | 0190-sliders.js |
| sliderSet | 13094 | 5 | — | 0190-sliders.js |
| sliderValues | 13099 | 5 | — | 0190-sliders.js |
| sliderShown | 13104 | 1 | — | 0190-sliders.js |
| sliderBox | 13107 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 13233 | 22 | — | 0190-sliders.js |
| sliderGif | 13257 | 39 | — | 0190-sliders.js |
| frameWithBand | 13297 | 12 | — | 0190-sliders.js |
| closedCurve | 13311 | 6 | — | 0190-sliders.js |
| selfCrossings | 13323 | 35 | — | 0190-sliders.js |
| crossesItself | 13358 | 38 | — | 0190-sliders.js |
| overlapShare | 13399 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 13435 | 1 | — | 0190-sliders.js |
| curveValue | 13436 | 16 | — | 0190-sliders.js |
| curveToolsChanged | 13452 | 23 | — | 0190-sliders.js |
| computeCurves | 13475 | 12 | — | 0190-sliders.js |
| curvesBox | 13488 | 8 | — | 0190-sliders.js |
| drawCurves | 13496 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13516 | 10 | — | 0190-sliders.js |
| openPlot | 13526 | 200 | — | 0190-sliders.js |
| openPlotWith | 13734 | 30 | — | 0190-sliders.js |
| askEngine | 13770 | 4 | — | 0190-sliders.js |
| numValue | 13778 | 4 | — | 0190-sliders.js |
| exactText | 13783 | 4 | — | 0190-sliders.js |
| applyPending | 13788 | 45 | — | 0190-sliders.js |
| compute | 13833 | 92 | — | 0190-sliders.js |
| autoView | 13925 | 50 | — | 0190-sliders.js |
| ctlRoom | 13976 | 4 | — | 0190-sliders.js |
| withoutRoom | 13981 | 5 | — | 0190-sliders.js |
| gifRoom | 13987 | 5 | — | 0190-sliders.js |
| niceStep | 13992 | 6 | — | 0190-sliders.js |
| engineNum | 13999 | 3 | — | 0190-sliders.js |
| fmt | 14003 | 7 | — | 0190-sliders.js |
| gridValues | 14012 | 8 | — | 0190-sliders.js |
| viewOk | 14021 | 4 | — | 0190-sliders.js |
| draw | 14025 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 14136 | 27 | — | 0190-sliders.js |
| shortValue | 14165 | 10 | — | 0190-sliders.js |
| zoom | 14175 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 14206 | 134 | — | 0190-sliders.js |
| showPoint | 14340 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 14366 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 14415 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 14416 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 14421 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 14437 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 14441 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 14442 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 14457 | 29 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14486 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14496 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14517 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14569 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14573 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14574 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14576 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14585 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14596 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14607 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14618 | 23 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14643 | 10 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14658 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14679 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14686 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14693 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14712 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14730 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14732 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14745 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14772 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14774 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14779 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14792 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14800 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14802 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14821 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14844 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14850 | 6 | — | 0220-only-where-the-functions.js |
| realEdge | 14858 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14877 | 30 | — | 0220-only-where-the-functions.js |
| intersectParts | 14908 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14920 | 13 | — | 0220-only-where-the-functions.js |
| numberPartVec | 14933 | 1 | — | 0220-only-where-the-functions.js |
| limitNums | 14935 | 4 | — | 0220-only-where-the-functions.js |
| rangeNums | 14940 | 5 | — | 0220-only-where-the-functions.js |
| partsText | 14946 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14947 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14949 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14950 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14957 | 15 | — | 0220-only-where-the-functions.js |
| curveLength | 14975 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 15002 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 15070 | 56 | — | 0230-area.js |
| syncAreaBox | 15127 | 8 | — | 0230-area.js |
| setAreaOpen | 15137 | 11 | — | 0230-area.js |
| revToggled | 15150 | 11 | — | 0230-area.js |
| revFailed | 15169 | 6 | — | 0230-area.js |
| revLit | 15175 | 1 | — | 0230-area.js |
| revTo3d | 15176 | 25 | — | 0230-area.js |
| revHint | 15203 | 13 | — | 0230-area.js |
| revReady | 15218 | 7 | — | 0230-area.js |
| buildShapes | 15229 | 27 | — | 0230-area.js |
| buildShapes2d | 15256 | 1 | — | 0230-area.js |
| drawShape2d | 15259 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 15270 | 19 | — | 0230-area.js |
| areaG | 15289 | 1 | — | 0230-area.js |
| areaTyped | 15293 | 1 | — | 0230-area.js |
| areaPairChanged | 15294 | 64 | — | 0230-area.js |
| areaEdgeMoved | 15361 | 16 | — | 0230-area.js |
| findCrossings | 15381 | 34 | — | 0230-area.js |
| crossingsOver | 15418 | 12 | — | 0230-area.js |
| niceNumber | 15432 | 14 | — | 0230-area.js |
| short | 15446 | 1 | — | 0230-area.js |
| splitRoots | 15448 | 8 | — | 0230-area.js |
| computeArea | 15459 | 10 | — | 0230-area.js |
| areaKey | 15470 | 4 | — | 0230-area.js |
| showAreaMode | 15474 | 7 | — | 0230-area.js |
| setAreaMode | 15481 | 11 | — | 0230-area.js |
| revealArea | 15493 | 9 | — | 0230-area.js |
| computeAreaOnly | 15503 | 75 | — | 0230-area.js |
| seriesY | 15580 | 11 | — | 0230-area.js |
| drawArea | 15591 | 88 | — | 0230-area.js |
| fmtK | 15680 | 5 | — | 0230-area.js |
| revState | 15686 | 4 | — | 0230-area.js |
| revUndoable | 15690 | 12 | — | 0230-area.js |
| revRestore | 15702 | 7 | — | 0230-area.js |
| revOpen | 15710 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15729 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15730 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15732 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15737 | 11 | — | 0240-solids-of-revolution.js |
| revAt | 15749 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15752 | 10 | — | 0240-solids-of-revolution.js |
| revCuts | 15766 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15800 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15807 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15815 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15835 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15845 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15849 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15904 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15906 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 16044 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 16071 | 78 | — | 0240-solids-of-revolution.js |
| buildRevolution | 16152 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 16296 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 16328 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 16341 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 16357 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 16358 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 16360 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 16372 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 16385 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 16392 | 4 | — | 0240-solids-of-revolution.js |
| radText | 16396 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 16407 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16613 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16630 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16796 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16814 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16817 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16841 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16861 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16868 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16893 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16906 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16972 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 17086 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 17121 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 17134 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 17164 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 17186 | 1 | — | 0260-volume.js |
| shapeTo3d | 17188 | 7 | — | 0260-volume.js |
| buildVolume3d | 17195 | 143 | — | 0260-volume.js |
| volumeAuto | 17340 | 10 | — | 0260-volume.js |
| volumeAndSurface | 17352 | 6 | — | 0260-volume.js |
| drawSphere | 17360 | 25 | — | 0260-volume.js |
| clearVolume | 17386 | 8 | — | 0260-volume.js |
| setVolumeShade | 17396 | 15 | — | 0260-volume.js |
| solidNow | 17419 | 7 | — | 0260-volume.js |
| showSolidValues | 17426 | 17 | — | 0260-volume.js |
| solidRefresh | 17444 | 4 | — | 0260-volume.js |
| closeVolumeBox | 17449 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 17456 | 30 | — | 0260-volume.js |
| volumeSetup | 17487 | 10 | — | 0260-volume.js |
| realRegion | 17507 | 10 | — | 0260-volume.js |
| findRealRegion | 17517 | 58 | — | 0260-volume.js |
| signChanges | 17576 | 9 | — | 0260-volume.js |
| polar | 17585 | 1 | — | 0260-volume.js |
| regionExpr | 17588 | 6 | — | 0260-volume.js |
| regionNumeric | 17596 | 10 | — | 0260-volume.js |
| regionDigits | 17607 | 1 | — | 0260-volume.js |
| regionExact | 17613 | 1 | — | 0260-volume.js |
| regionIntegral | 17616 | 9 | — | 0260-volume.js |
| aboutValue | 17626 | 1 | — | 0260-volume.js |
| computeVolume | 17629 | 32 | — | 0260-volume.js |
| encOffer | 17664 | 9 | — | 0260-volume.js |
| computeSurface | 17675 | 64 | — | 0260-volume.js |
| encD | 17762 | 1 | — | 0260-volume.js |
| encGrid | 17764 | 5 | — | 0260-volume.js |
| encParts | 17770 | 22 | — | 0260-volume.js |
| encEdge | 17794 | 14 | — | 0260-volume.js |
| nearSimples | 17809 | 12 | — | 0260-volume.js |
| nearSimple | 17821 | 1 | — | 0260-volume.js |
| shiftSq | 17823 | 1 | — | 0260-volume.js |
| encValues | 17825 | 1 | — | 0260-volume.js |
| encRound | 17827 | 39 | — | 0260-volume.js |
| encRect | 17868 | 33 | — | 0260-volume.js |
| encSum | 17903 | 28 | — | 0260-volume.js |
| encNumeric | 17933 | 6 | — | 0260-volume.js |
| encText | 17940 | 12 | — | 0260-volume.js |
| encExpr | 17954 | 13 | — | 0260-volume.js |
| encIntegral | 17969 | 20 | — | 0260-volume.js |
| encRegion | 17992 | 34 | — | 0260-volume.js |
| computeEnclosed | 18027 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 18117 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 18118 | 2 | — | 0270-regions-given-by-formulas.js |
| splitAtE | 18131 | 10 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 18143 | 20 | — | 0270-regions-given-by-formulas.js |
| cusP | 18164 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 18166 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 18265 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 18337 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 18354 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 18354 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 18356 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 18363 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 18378 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 18386 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 18392 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 18426 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 18436 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 18448 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 18532 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18538 | 8 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18547 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18620 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18622 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18631 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18656 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18687 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18753 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18773 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18786 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18797 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18798 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18804 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18854 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18855 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18861 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18885 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18894 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18925 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18932 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18935 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18942 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18960 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18964 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18987 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18994 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18999 | 1 | — | 0290-3d-plot-1.js |
| build3d | 19000 | 182 | — | 0290-3d-plot-1.js |
| zRange3d | 19183 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 19196 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 19246 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 19254 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 19270 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 19304 | 16 | — | 0290-3d-plot-1.js |
| realHost | 19322 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 19323 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 19330 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 19336 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 19348 | 5 | — | 0290-3d-plot-1.js |
| openReal | 19353 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 19368 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 19387 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 19408 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 19458 | 10 | — | 0290-3d-plot-1.js |
| labText | 19469 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 19472 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 19473 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 19484 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 19499 | 4 | — | 0290-3d-plot-1.js |
| startFill | 19504 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 19523 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19538 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19567 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19569 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19571 | 1 | — | 0290-3d-plot-1.js |
| digits | 19573 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19583 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19587 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19594 | 29 | — | 0290-3d-plot-1.js |
| digText | 19624 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19633 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19635 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19637 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19641 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19653 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19733 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19742 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19758 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19765 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19934 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19961 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19990 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 20011 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 20023 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 20036 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 20049 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 20109 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 20112 | 12 | — | 0290-3d-plot-1.js |
| specRims | 20141 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 20219 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 20250 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 20292 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 20338 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 20345 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 20351 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 20360 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 20365 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 20371 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 20372 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 20373 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 20377 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 20378 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 20379 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 20387 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 20439 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 20463 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 20520 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20550 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20581 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20605 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20612 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20667 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20674 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20885 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20904 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20947 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20950 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20951 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20953 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20957 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20963 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 21078 | 48 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 21127 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 21147 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 21282 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 21295 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 21352 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 21473 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21638 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21681 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21881 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21902 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21904 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21915 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21934 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21965 | 1 | — | 0310-3d-plot-3.js |
| pp | 21967 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21970 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21977 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21987 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21994 | 32 | — | 0310-3d-plot-3.js |
| revolve | 22032 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 22072 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 22080 | 5 | — | 0310-3d-plot-3.js |
| extrude | 22087 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 22117 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 22119 | 5 | — | 0310-3d-plot-3.js |
| headPts | 22126 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 22143 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 22157 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 22232 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 22347 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 22417 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 22446 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 22499 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 22524 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22583 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22595 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22847 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22851 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23634 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23647 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23668 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23699 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23919 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23920 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23922 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23931 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23932 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23934 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23937 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23938 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23944 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23955 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23956 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23969 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 24002 | 14 | — | 0330-shapes-area-length-volume.js |
| headRow | 24016 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 24036 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 24059 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 24083 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 24104 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 24119 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 24139 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 24164 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 24174 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 24197 | 10 | — | 0330-shapes-area-length-volume.js |
| geoLimits | 24210 | 23 | — | 0330-shapes-area-length-volume.js |
| openShapes | 24236 | 520 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24766 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24772 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24774 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24793 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24851 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24855 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24861 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24869 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24881 | 196 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 25084 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 25087 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 25090 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 25091 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 25092 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 25118 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 25125 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 25137 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 25146 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 25166 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 25189 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 25195 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 25199 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 25218 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 25256 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 25300 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 25334 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 25336 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 25337 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 25343 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 25345 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 25357 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 25370 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 25382 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 25393 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 25412 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 25425 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 25447 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 25454 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 25466 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 25471 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 25516 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 25544 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25559 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25596 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25664 | 212 | — | 0370-volume-from-measured-values.js |
| showSphere | 25877 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25902 | 14 | — | 0380-user-definitions.js |
| noteNames | 25917 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25933 | 26 | — | 0380-user-definitions.js |
| renameDef | 25963 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25972 | 1 | — | 0380-user-definitions.js |
| openDefs | 25973 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 26120 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 26128 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 26147 | 9 | — | 0390-exchange-rates.js |
| openRates | 26156 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 26190 | 1 | — | 0400-history-search-selection.js |
| foundLines | 26200 | 1 | — | 0400-history-search-selection.js |
| selectFound | 26201 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 26210 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 26221 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 26231 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 26275 | 21 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 26296 | 12 | histSel | 0400-history-search-selection.js |
| toggleSelected | 26308 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 26321 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 26334 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 26335 | 28 | — | 0400-history-search-selection.js |
| selKey | 26368 | 1 | — | 0400-history-search-selection.js |
| selJudge | 26369 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 26393 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 26418 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 26426 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 26454 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 26462 | 12 | — | 0400-history-search-selection.js |
| selMore | 26474 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 26547 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26552 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26564 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26565 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26581 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26590 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26615 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26640 | 12 | — | 0410-memory-keys.js |
| showMemory | 26652 | 6 | — | 0410-memory-keys.js |
| memOp | 26664 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26681 | 3 | — | 0410-memory-keys.js |
| memAdd | 26684 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26734 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26751 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26761 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26767 | 5 | — | 0420-what-is-new.js |
| closeNews | 26774 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26775 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26820 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26843 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26844 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26847 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26858 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26860 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26889 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26899 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26904 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26913 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26963 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26965 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26981 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26990 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26999 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 27017 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 27039 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 27057 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 27066 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 27083 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 27086 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 27092 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 27101 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 27111 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 27122 | 22 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 27146 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 27167 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 27168 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 27182 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 27188 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 27194 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 27209 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 27313 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 27320 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 27348 | 4 | — | 0440-everyday-calculations.js |
| readBox | 27354 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 27363 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 27370 | 4 | — | 0440-everyday-calculations.js |
| decOf | 27379 | 3 | — | 0440-everyday-calculations.js |
| decShown | 27384 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 27389 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 27390 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 27391 | 7 | — | 0440-everyday-calculations.js |
| numBox | 27400 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 27405 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 27416 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 27423 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 27447 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 27450 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 27467 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 27498 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 27505 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 27508 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 27511 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 27515 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 27526 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 27545 | 217 | — | 0440-everyday-calculations.js |
| showTable | 27764 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27782 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27784 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27792 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27795 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27804 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27811 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27818 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27846 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27847 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27851 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27863 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27877 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27939 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27972 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 28061 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 28074 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 28107 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 28170 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 28172 | 30 | — | 0440-everyday-calculations.js |
| investLine | 28208 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 28215 | 1 | — | 0445-everyday-calculations-2.js |
| money | 28217 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 28218 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 28220 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 28221 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 28223 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 28225 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 28226 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 28229 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 28236 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 28237 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 28239 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 28241 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 28254 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 28260 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 28263 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 28264 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 28268 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 28329 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 28339 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 28349 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 28452 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 28527 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28577 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28650 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28690 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28695 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28701 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28759 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28766 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28768 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28788 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28789 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28790 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28792 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28795 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28796 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28842 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28857 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28861 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28867 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28873 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28919 | 1 | — | 0450-conversion.js |
| fuelFrom | 28920 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28923 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28942 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28944 | 5 | — | 0460-statistics-1.js |
| statNum | 28950 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28965 | 5 | — | 0460-statistics-1.js |
| statVal | 28974 | 4 | — | 0460-statistics-1.js |
| statPlain | 28986 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28997 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 29009 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 29021 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 29034 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 29041 | 4 | — | 0460-statistics-1.js |
| statMedian | 29051 | 1 | — | 0460-statistics-1.js |
| statSum | 29055 | 5 | — | 0460-statistics-1.js |
| statOne | 29061 | 17 | — | 0460-statistics-1.js |
| allSame | 29081 | 1 | — | 0460-statistics-1.js |
| statLine | 29084 | 17 | — | 0460-statistics-1.js |
| statR2 | 29103 | 10 | — | 0460-statistics-1.js |
| statModels | 29114 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 29233 | 5 | — | 0460-statistics-1.js |
| noteExpand | 29243 | 14 | — | 0460-statistics-1.js |
| slipKey | 29285 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 29287 | 155 | — | 0460-statistics-1.js |
| importDecode | 29457 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 29474 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 29495 | 7 | — | 0460-statistics-1.js |
| importParse | 29503 | 33 | — | 0460-statistics-1.js |
| importFailText | 29536 | 9 | — | 0460-statistics-1.js |
| messageSheet | 29547 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29562 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29637 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29661 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29667 | 2 | — | 0460-statistics-1.js |
| noteWord | 29671 | 1 | — | 0460-statistics-1.js |
| noteUses | 29673 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29687 | 671 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 30363 | 9 | — | 0460-statistics-1.js |
| DISTS | 30373 | 7 | — | 0460-statistics-1.js |
| distCheck | 30382 | 7 | — | 0460-statistics-1.js |
| distPdf | 30390 | 14 | — | 0460-statistics-1.js |
| distMoments | 30425 | 7 | — | 0470-statistics-2.js |
| distRange | 30432 | 8 | — | 0470-statistics-2.js |
| distExpr | 30446 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 30463 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 30506 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 30534 | 15 | — | 0470-statistics-2.js |
| niceTicks | 30550 | 8 | — | 0470-statistics-2.js |
| tickNum | 30558 | 1 | — | 0470-statistics-2.js |
| binStep | 30562 | 10 | — | 0470-statistics-2.js |
| statPoly | 30573 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30594 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30596 | 1 | — | 0470-statistics-2.js |
| statsNow | 30602 | 1 | — | 0470-statistics-2.js |
| statsWith | 30609 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30621 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30644 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30658 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 31396 | 5 | — | 0470-statistics-2.js |
| convertPane | 31403 | 6 | — | 0470-statistics-2.js |
| buildConverter | 31410 | 201 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31817 | 1 | — | 0480-tools-1.js |
| toolMatches | 31818 | 6 | — | 0480-tools-1.js |
| toolTexts | 31829 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31842 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31851 | 4 | — | 0480-tools-1.js |
| toolMoment | 31860 | 1 | — | 0480-tools-1.js |
| toolCopy | 31861 | 1 | — | 0480-tools-1.js |
| toolKeep | 31862 | 1 | — | 0480-tools-1.js |
| toolMemo | 31864 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31865 | 1 | — | 0480-tools-1.js |
| itApi | 31866 | 8 | — | 0480-tools-1.js |
| loadCAD | 31875 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31881 | 4 | — | 0480-tools-1.js |
| cadApi | 31885 | 12 | — | 0480-tools-1.js |
| openCAD | 31897 | 4 | — | 0480-tools-1.js |
| pickCad | 31903 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31928 | 8 | — | 0480-tools-1.js |
| cadArrived | 31936 | 26 | — | 0480-tools-1.js |
| loadAR | 31963 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31966 | 4 | — | 0480-tools-1.js |
| arApi | 31972 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31979 | 3 | — | 0480-tools-1.js |
| loadTech | 31985 | 4 | — | 0480-tools-1.js |
| jsonOf | 31989 | 1 | — | 0480-tools-1.js |
| techApi | 31990 | 23 | — | 0480-tools-1.js |
| openTech | 32013 | 3 | — | 0480-tools-1.js |
| addToolLine | 32018 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 32032 | 1 | — | 0480-tools-1.js |
| itKindOf | 32037 | 15 | — | 0480-tools-1.js |
| itWork | 32052 | 4 | — | 0480-tools-1.js |
| itPreview | 32057 | 8 | — | 0480-tools-1.js |
| itCommit | 32066 | 8 | — | 0480-tools-1.js |
| updateItBand | 32077 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 32093 | 3 | — | 0480-tools-1.js |
| useTool | 32096 | 11 | — | 0480-tools-1.js |
| toolRow | 32107 | 5 | — | 0480-tools-1.js |
| openTools | 32112 | 57 | — | 0480-tools-1.js |
| PH_CATS | 32178 | 2 | — | 0480-tools-1.js |
| PV | 32181 | 23 | — | 0480-tools-1.js |
| PHYS | 32206 | 144 | — | 0480-tools-1.js |
| sigDigits | 32351 | 8 | — | 0480-tools-1.js |
| sigRound | 32361 | 13 | — | 0480-tools-1.js |
| unitShow | 32375 | 1 | — | 0480-tools-1.js |
| supNum | 32376 | 1 | — | 0480-tools-1.js |
| unitDim | 32379 | 8 | — | 0480-tools-1.js |
| physValue | 32389 | 11 | — | 0480-tools-1.js |
| physParse | 32401 | 6 | — | 0480-tools-1.js |
| physSolve | 32408 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 32448 | 193 | — | 0480-tools-1.js |
| PR_UNITS | 32649 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 32650 | 1 | — | 0480-tools-1.js |
| prRng | 32653 | 5 | — | 0480-tools-1.js |
| prGcd | 32658 | 1 | — | 0480-tools-1.js |
| prQ | 32659 | 1 | — | 0480-tools-1.js |
| prQtext | 32660 | 1 | — | 0480-tools-1.js |
| prPoly | 32663 | 9 | — | 0480-tools-1.js |
| prMake | 32673 | 75 | — | 0480-tools-1.js |
| prSteps | 32749 | 1 | — | 0480-tools-1.js |
| prAsk | 32750 | 6 | — | 0480-tools-1.js |
| prAnswer | 32757 | 8 | — | 0480-tools-1.js |
| prParts | 32766 | 7 | — | 0480-tools-1.js |
| prJudge | 32774 | 23 | — | 0480-tools-1.js |
| prHint | 32798 | 11 | — | 0480-tools-1.js |
| prRedo | 32809 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32810 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32811 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32815 | 2 | — | 0480-tools-1.js |
| prIsIT | 32817 | 1 | — | 0480-tools-1.js |
| prSub | 32818 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32819 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32820 | 76 | — | 0480-tools-1.js |
| prAskIT | 32896 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32922 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32934 | 18 | — | 0480-tools-1.js |
| prHintIT | 32953 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32981 | 32 | — | 0480-tools-1.js |
| itGoName | 33129 | 6 | — | 0490-tools-2.js |
| itGo | 33135 | 4 | — | 0490-tools-2.js |
| itIndexInto | 33140 | 23 | — | 0490-tools-2.js |
| openITIndex | 33163 | 12 | — | 0490-tools-2.js |
| prPrintPage | 33177 | 13 | — | 0490-tools-2.js |
| prPrint | 33190 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 33200 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 33310 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 33394 | 1 | — | 0490-tools-2.js |
| cardOf | 33403 | 1 | — | 0490-tools-2.js |
| levelName | 33404 | 1 | — | 0490-tools-2.js |
| openLearn | 33405 | 30 | — | 0490-tools-2.js |
| cardGraph | 33436 | 34 | — | 0490-tools-2.js |
| cardExample | 33474 | 18 | — | 0490-tools-2.js |
| cardSection | 33492 | 1 | — | 0490-tools-2.js |
| symLearned | 33509 | 1 | — | 0490-tools-2.js |
| symDictInto | 33510 | 26 | — | 0490-tools-2.js |
| symExample | 33540 | 7 | — | 0490-tools-2.js |
| symSlider | 33548 | 25 | — | 0490-tools-2.js |
| openSymCard | 33574 | 25 | — | 0490-tools-2.js |
| openSymPractice | 33601 | 33 | — | 0490-tools-2.js |
| openCard | 33635 | 34 | — | 0490-tools-2.js |
| autoArgs | 33670 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33680 | 27 | — | 0490-tools-2.js |
| keyWhere | 33711 | 8 | — | 0490-tools-2.js |
| howShown | 33719 | 1 | — | 0490-tools-2.js |
| howGo | 33720 | 1 | — | 0490-tools-2.js |
| howRow | 33721 | 9 | — | 0490-tools-2.js |
| cardForLine | 33731 | 24 | — | 0490-tools-2.js |
| cardKeys | 33756 | 1 | — | 0490-tools-2.js |
| cardHow | 33761 | 7 | — | 0490-tools-2.js |
| lsE | 33769 | 1 | — | 0490-tools-2.js |
| lsS | 33770 | 1 | — | 0490-tools-2.js |
| lessonFill | 33781 | 10 | — | 0490-tools-2.js |
| prHow | 33792 | 1 | — | 0490-tools-2.js |
| unitSheet | 33795 | 10 | — | 0490-tools-2.js |
| newestLine | 33808 | 1 | — | 0490-tools-2.js |
| openToolId | 33809 | 1 | — | 0490-tools-2.js |
| open3dTry | 33810 | 7 | — | 0490-tools-2.js |
| needLine | 33817 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33818 | 36 | — | 0490-tools-2.js |
| openAppCard | 33854 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33873 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33878 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33886 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33898 | 8 | — | 0500-lists.js |
| openLists | 33906 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33916 | 49 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33982 | 2 | — | 0510-result-actions.js |
| copyActs | 33984 | 1 | — | 0510-result-actions.js |
| valueSheet | 33985 | 6 | — | 0510-result-actions.js |
| resultSheet | 33999 | 11 | — | 0510-result-actions.js |
| shownToEngine | 34012 | 7 | — | 0510-result-actions.js |
| keepResult | 34026 | 51 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 34199 | 205 | S, lastSaved | 0520-settings.js |
| settingsChanged | 34404 | 35 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| chipNeeded | 34444 | 1 | — | 0520-settings.js |
| updateChips | 34445 | 12 | — | 0520-settings.js |
| fitBar | 34463 | 8 | — | 0520-settings.js |
| fitEntry | 34481 | 12 | — | 0520-settings.js |
| setPrecisionNow | 34497 | 10 | — | 0520-settings.js |
| precisionSheet | 34508 | 14 | — | 0520-settings.js |
| cycle | 34522 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 34548 | 5 | — | 0530-about.js |
| shareApp | 34554 | 6 | — | 0530-about.js |
| sendFeedback | 34562 | 9 | — | 0530-about.js |
| openAbout | 34571 | 51 | — | 0530-about.js |
| loadLicenses | 34623 | 10 | — | 0530-about.js |
| openLicenses | 34633 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 34663 | 1 | — | 0540-pro.js |
| proPrompt | 34669 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34706 | 5 | — | 0540-pro.js |
| openTerms | 34714 | 1 | — | 0540-pro.js |
| cautionLine | 34720 | 4 | — | 0540-pro.js |
| joinSentences | 34725 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34730 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34742 | 1 | — | 0540-pro.js |
| PRO_LINE | 34744 | 24 | — | 0540-pro.js |
| PRO_INFO | 34769 | 32 | — | 0540-pro.js |
| proFeatures | 34805 | 7 | — | 0540-pro.js |
| proIco | 34835 | 6 | — | 0540-pro.js |
| freeFeatures | 34842 | 6 | — | 0540-pro.js |
| openPro | 34848 | 7 | — | 0540-pro.js |
| proStrip | 34859 | 18 | — | 0540-pro.js |
| fillPro | 34877 | 78 | — | 0540-pro.js |
| buyPro | 34955 | 4 | — | 0540-pro.js |
| restorePro | 34959 | 5 | — | 0540-pro.js |
| proChanged | 34965 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34981 | 30 | — | 0550-export.js |
| plainNumber | 35016 | 4 | — | 0550-export.js |
| clearHistImport | 35028 | 4 | histImport | 0550-export.js |
| importHistory | 35032 | 6 | histImport | 0550-export.js |
| csvContext | 35053 | 6 | — | 0550-export.js |
| readContext | 35059 | 13 | — | 0550-export.js |
| mapSnapshot | 35072 | 1 | — | 0550-export.js |
| fitFormOk | 35077 | 1 | — | 0550-export.js |
| histArith | 35083 | 28 | — | 0550-export.js |
| histValueOk | 35111 | 1 | — | 0550-export.js |
| histDec | 35119 | 1 | — | 0550-export.js |
| histKindCell | 35127 | 1 | — | 0550-export.js |
| histValueCell | 35134 | 1 | — | 0550-export.js |
| histSolFits | 35137 | 9 | — | 0550-export.js |
| histValueFits | 35149 | 21 | — | 0550-export.js |
| histToolFromFile | 35174 | 15 | — | 0550-export.js |
| histKeyExpr | 35190 | 1 | — | 0550-export.js |
| histFromComma | 35192 | 7 | — | 0550-export.js |
| histFromFile | 35203 | 6 | — | 0550-export.js |
| histExprFromFile | 35212 | 4 | — | 0550-export.js |
| histMinute | 35218 | 1 | — | 0550-export.js |
| histFileSame | 35231 | 23 | — | 0550-export.js |
| histAnswerKey | 35257 | 6 | — | 0550-export.js |
| histSameLine | 35266 | 2 | — | 0550-export.js |
| renumberRead | 35272 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 35287 | 6 | — | 0550-export.js |
| parseHistoryFile | 35294 | 91 | — | 0550-export.js |
| histCsvKey | 35410 | 1 | — | 0550-export.js |
| readHistoryFile | 35419 | 85 | histPinned | 0550-export.js |
| historyFileText | 35508 | 1 | — | 0550-export.js |
| exportHistory | 35511 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 35542 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 35547 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 35555 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 35565 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 35571 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 35580 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 35598 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 35628 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 35651 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 35658 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35693 | 7 | — | 0570-back-pause.js |
| resetKeys | 35704 | 5 | — | 0570-back-pause.js |
| resetSheet | 35709 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35734 | 12 | — | 0570-back-pause.js |
| undoReady | 35748 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35752 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35754 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35757 | 7 | — | 0570-back-pause.js |
| resetAll | 35764 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35794 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35803 | 23 | — | 0570-back-pause.js |
| defsOf | 35826 | 1 | — | 0570-back-pause.js |
| namesGone | 35828 | 10 | — | 0570-back-pause.js |
| putBackLater | 35841 | 7 | — | 0570-back-pause.js |
| lostSheet | 35850 | 10 | — | 0570-back-pause.js |
| resetUndo | 35860 | 19 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35921 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35930 | 4 | — | 0570-back-pause.js |
| plainObj | 35934 | 1 | — | 0570-back-pause.js |
| keptInner | 35936 | 1 | — | 0570-back-pause.js |
| nameOk | 35938 | 1 | — | 0570-back-pause.js |
| textOk | 35939 | 1 | — | 0570-back-pause.js |
| defVarOk | 35940 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35941 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35944 | 2 | — | 0570-back-pause.js |
| backupValue | 35947 | 56 | — | 0570-back-pause.js |
| backupCheck | 36006 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 36055 | 4 | — | 0570-back-pause.js |
| utf8Size | 36080 | 10 | — | 0570-back-pause.js |
| megabytes | 36090 | 1 | — | 0570-back-pause.js |
| groupedInt | 36091 | 1 | — | 0570-back-pause.js |
| backupOver | 36093 | 35 | — | 0570-back-pause.js |
| backupData | 36129 | 24 | — | 0570-back-pause.js |
| backupExport | 36153 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 36190 | 12 | — | 0570-back-pause.js |
| backupImportPick | 36204 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 36222 | 13 | — | 0570-back-pause.js |
| backupArrived | 36236 | 7 | — | 0570-back-pause.js |
| backupSheet | 36244 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 36274 | 1 | — | 0570-back-pause.js |
| defineEach | 36276 | 12 | — | 0570-back-pause.js |
| backupApply | 36288 | 47 | — | 0570-back-pause.js |
| closeBackupTip | 36339 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 36340 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 36373 | 3 | — | 0580-boot.js |
| activeSkin | 36376 | 1 | — | 0580-boot.js |
| skinFace | 36378 | 6 | — | 0580-boot.js |
| openSettingAt | 36385 | 8 | — | 0580-boot.js |
| openThemes | 36394 | 5 | — | 0580-boot.js |
| closeSkinTip | 36404 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 36405 | 21 | skinTip | 0580-boot.js |
| tellBars | 36429 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 36439 | 7 | — | 0580-boot.js |
| addKeyHint | 36447 | 4 | — | 0580-boot.js |
| syncKeyHints | 36451 | 6 | — | 0580-boot.js |
| fitKeyHints | 36459 | 13 | — | 0580-boot.js |
| applyTheme | 36473 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 36504 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 36528 | 20 | — | 0580-boot.js |
| chooseLanguage | 36551 | 5 | — | 0580-boot.js |
| langAutoLabel | 36557 | 5 | — | 0580-boot.js |
| langAutoNote | 36562 | 1 | — | 0580-boot.js |
| setLanguage | 36563 | 25 | — | 0580-boot.js |
| boot | 36612 | 29 | — | 0580-boot.js |
| startupMark | 36646 | 8 | — | 0580-boot.js |
| startEngine | 36654 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
