# app.js の関数の地図（自動で作る：node core/tools/function-map.mjs）

R1（refactor-design.md 第 7 版 §6.1）。開発チャットは変更の前にここを読む。app.js の行数 35,961、ページの関数の一番上の関数 1,569、共有の変数（let）124。

- 「書く変数」は、その関数（中の関数も含む）が代入する共有の変数。同じ名前を中で宣言した関数の分は数えない（簡単な決まり）。
- 部分は app.js の「// ------- 名前」の区切り。行は今の app.js の行。

- R4 から app.js は page/app の部品をつないで作る（core/tools/build-app.mjs）。「ファイル」はその関数のある部品。

## 長い関数（上位 30）

| 関数 | 行 | 長さ | 部分 | ファイル |
|---|---|---|---|---|
| draw3d | 22322 | 782 | 3D plot | 0320-3d-plot-4.js |
| openStatsTool | 30087 | 737 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| openNotesTool | 29129 | 658 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openShapes | 23695 | 514 | shapes: area, length, volume | 0330-shapes-area-length-volume.js |
| modelOverlay | 22066 | 251 | 3D plot | 0310-3d-plot-3.js |
| commitWork | 5053 | 250 | Giac (2.1.0, feature/cas-giac, D-018 to D-020) | 0100-giac-1.js |
| simpleTool | 26992 | 213 | everyday calculations (1.12.0, C1) | 0440-everyday-calculations.js |
| openSections | 25116 | 210 | volume from measured values (1.11.0) | 0370-volume-from-measured-values.js |
| curveSolidShape | 15889 | 204 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| openSettings | 33520 | 202 | settings | 0520-settings.js |
| openPlot | 13058 | 197 | sliders (1.15.0) | 0190-sliders.js |
| liquidPaint | 21152 | 195 | 3D plot | 0310-3d-plot-3.js |
| openProfileTool | 24334 | 195 | solid from a profile (1.12.0, D2; QCalc Pro) | 0340-solid-from-a-profile.js |
| openPhysicsTool | 31796 | 191 | tools | 0480-tools-1.js |
| openWhole | 8666 | 189 | next steps and details (1.15.0) | 0130-next-steps-and-details-1.js |
| build3d | 18475 | 179 | 3D plot | 0290-3d-plot-1.js |
| surfacePaint | 20146 | 177 | 3D plot | 0300-3d-plot-2.js |
| compute3d | 19237 | 166 | 3D plot | 0290-3d-plot-1.js |
| computeCurveSolid | 16112 | 163 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| liquidMesh | 20944 | 161 | 3D plot | 0300-3d-plot-2.js |
| openConverter | 30824 | 159 | statistics (1.12.0, C4) | 0470-statistics-2.js |
| notePasteRead | 28730 | 155 | statistics (1.12.0, C4) | 0460-statistics-1.js |
| openDefs | 25423 | 146 | user definitions | 0380-user-definitions.js |
| PHYS | 31554 | 144 | tools | 0480-tools-1.js |
| buildVolume3d | 16677 | 143 | volume (3D graph) | 0260-volume.js |
| buildRevolution | 15634 | 141 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| applyHistEdit | 10888 | 139 | a line of the history edited in place (1.15.0) | 0150-a-line-of-the.js |
| revShells | 15389 | 137 | solids of revolution (2D graph, 1.11.0) | 0240-solids-of-revolution.js |
| setupPlotGestures | 13735 | 134 | sliders (1.15.0) | 0190-sliders.js |
| gl3dPaint | 20618 | 133 | 3D plot | 0300-3d-plot-2.js |

## 共有の変数（書く関数の多い順、上位 60）

| 変数 | 宣言の行 | 読む関数 | 書く関数 | 書く関数（10 まで） |
|---|---|---|---|---|
| sheetResolve | 11036 | 19 | 17 | backupSheet, closeSheet, digitsSheet, lineSizeSheet, messageSheet, openDetails, openQuickSheet, openStatsTool, openSteps, openStlSheet |
| histPinned | 1515 | 6 | 10 | addToolLine, commitWork, keepResult, keysBackAtEnd, openSteps, pinHistHere, readHistoryFile, renderHistory, revealCaret, revealHistLine |
| editTarget | 2505 | 20 | 9 | buildEquations, buildMatrixGrid, closeForm, focusBox, formCalculate, formClear, makeFormBox, openForm, setMatrixCells |
| savingWhat | 27222 | 1 | 5 | backupExport, fileSaved, openNotesTool, openStlSheet, saveTableCsv |
| histNo | 1387 | 12 | 4 | clearAllHistory, numberLines, renumberRead, resetAll |
| histEdit | 10399 | 34 | 3 | applyHistEdit, endHistEdit, startHistEdit |
| tapMarks | 1522 | 6 | 3 | dropTapMark, keepLine, pruneTapMarks |
| page2 | 2011 | 5 | 3 | applyDualKeys, setPage, settingsChanged |
| rpnBusy | 2246 | 5 | 3 | rpnEnter, rpnOp, rpnSwap |
| ratesTime | 25596 | 5 | 3 | autoUpdateRates, openRates, startEngine |
| olderLeft | 7820 | 4 | 3 | commitWork, drawOlder, renderHistory |
| undoText | 2470 | 2 | 3 | dropUndo, offerUndo, remapRefsOutside |
| selLast | 25724 | 1 | 3 | openHistSelect, selectRange, toggleSelected |
| statImport | 29003 | 1 | 3 | importArrived, openNotesTool, openStatsTool |
| kept | 1519 | 45 | 2 | keepLine, releaseKept |
| histSel | 1495 | 13 | 2 | closeHistSelect, openHistSelect |
| liveCellOn | 1524 | 7 | 2 | liveCell, liveCellOff |
| page | 1806 | 7 | 2 | setPage, settingsChanged |
| sugData | 11916 | 6 | 2 | buildSugData, invalidateCatalogs |
| backupTip | 35589 | 5 | 2 | closeBackupTip, maybeBackupTip |
| newsCard | 1495 | 4 | 2 | closeNews, showNews |
| memory | 1497 | 4 | 2 | memAdd, memOp |
| fromBand | 1525 | 4 | 2 | hideFromBand, showFromBand |
| ansLater | 488 | 3 | 2 | ansAgain, ansBack |
| committing | 5030 | 3 | 2 | commit, commitWork |
| stopping | 5030 | 3 | 2 | commit, commitWork |
| skinTip | 35654 | 3 | 2 | closeSkinTip, maybeSkinTip |
| histQuery | 1495 | 2 | 2 | closeHistSearch, openHistSearch |
| liveComposing | 1524 | 2 | 2 | liveCell, liveCellOff |
| autoFolded | 1595 | 2 | 2 | autoFold, foldKeys |
| refitT | 644 | 1 | 2 | applyTextSize, refitLines |
| lastSaved | 725 | 1 | 2 | openSettings, saveSettings |
| livePending | 1523 | 1 | 2 | exprChanged, showPreview |
| commitWaiting | 5030 | 1 | 2 | commitWork, startEngine |
| nextOpts | 11376 | 1 | 2 | runStarter, takeNextOpts |
| sugLoading | 11916 | 1 | 2 | invalidateCatalogs, loadSugData |
| histImport | 34336 | 1 | 2 | clearHistImport, importHistory |
| S | 693 | 79 | 1 | openSettings |
| NF | 764 | 46 | 1 | applyNumFmt |
| commaMode | 764 | 36 | 1 | applyNumFmt |
| engineReady | 3073 | 11 | 1 | startEngine |
| ansNos | 1404 | 8 | 1 | setAnsNos |
| PRO | 974 | 6 | 1 | proChanged |
| keysFolded | 2055 | 6 | 1 | foldKeys |
| dualKeys | 2011 | 5 | 1 | applyDualKeys |
| histTouching | 1538 | 4 | 1 | histTouchEnd |
| rpnKeys | 1964 | 4 | 1 | buildKeypad |
| digitsSeen | 26437 | 4 | 1 | digitsMark |
| histReveal | 1528 | 3 | 1 | revealHistLine |
| pinch | 1655 | 3 | 1 | bindPinch |
| engineName | 33849 | 3 | 1 | startEngine |
| toastTimer | 325 | 2 | 1 | toast |
| ansFromPage | 498 | 2 | 1 | setAnsFromPage |
| liveRes | 1523 | 2 | 1 | showPreview |
| progEl | 2183 | 2 | 1 | progBand |
| previewTimer | 3073 | 2 | 1 | exprChanged |
| busyTimer | 5030 | 2 | 1 | commitWork |
| flashTimer | 5324 | 2 | 1 | flashRecorded |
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
| saveSettings | 726 | 7 | lastSaved | 0040-settings.js |

### number format

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| deviceLocale | 746 | 4 | — | 0050-number-format.js |
| localeFormat | 753 | 11 | — | 0050-number-format.js |
| groupLike | 771 | 14 | — | 0050-number-format.js |
| applyNumFmt | 786 | 5 | NF, commaMode | 0050-number-format.js |
| mapSeps | 808 | 13 | — | 0050-number-format.js |
| isDigit | 821 | 1 | — | 0050-number-format.js |
| ungroupDots | 827 | 4 | — | 0050-number-format.js |
| toInternal | 831 | 10 | — | 0050-number-format.js |
| toDisplay | 842 | 8 | — | 0050-number-format.js |
| mathSource | 853 | 13 | — | 0050-number-format.js |
| commaMath | 867 | 17 | — | 0050-number-format.js |
| decSign | 885 | 1 | — | 0050-number-format.js |
| digitSpaces | 897 | 21 | — | 0050-number-format.js |
| groupedRun | 921 | 11 | — | 0050-number-format.js |
| formatProblem | 933 | 29 | — | 0050-number-format.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| readPro | 975 | 8 | — | 0060-pro.js |
| proOffered | 983 | 1 | — | 0060-pro.js |
| hasPro | 984 | 1 | — | 0060-pro.js |
| proGate | 1055 | 6 | — | 0060-pro.js |
| maxPrecision | 1061 | 1 | — | 0060-pro.js |
| try3dLeft | 1071 | 4 | — | 0060-pro.js |
| can3d | 1075 | 1 | — | 0060-pro.js |
| may3d | 1077 | 1 | — | 0060-pro.js |
| open3dOk | 1079 | 6 | — | 0060-pro.js |
| startTry3d | 1085 | 6 | — | 0060-pro.js |
| endTry3d | 1092 | 7 | — | 0060-pro.js |
| showTry3d | 1099 | 1 | — | 0060-pro.js |
| trycadLeft | 1104 | 1 | — | 0060-pro.js |
| trycadMark | 1108 | 1 | — | 0060-pro.js |
| trycadWasOn | 1109 | 1 | — | 0060-pro.js |
| cadOk | 1110 | 12 | — | 0060-pro.js |
| endTrycad | 1122 | 6 | — | 0060-pro.js |
| left3d | 1130 | 6 | — | 0060-pro.js |
| reviewApi | 1160 | 4 | — | 0060-pro.js |
| reviewRec | 1164 | 1 | — | 0060-pro.js |
| installTime | 1172 | 6 | — | 0060-pro.js |
| reviewWhy | 1179 | 22 | — | 0060-pro.js |
| reviewMoment | 1202 | 6 | — | 0060-pro.js |
| askReview | 1208 | 6 | — | 0060-pro.js |
| reviewNote | 1214 | 1 | — | 0060-pro.js |
| noteUse | 1220 | 5 | — | 0060-pro.js |
| countGoodAnswer | 1225 | 9 | — | 0060-pro.js |
| reviewDone | 1235 | 7 | — | 0060-pro.js |
| decimalsOnly | 1249 | 1 | — | 0060-pro.js |
| optsFor | 1250 | 4 | — | 0060-pro.js |
| addNotes | 1257 | 4 | — | 0060-pro.js |
| exactBeside | 1264 | 4 | — | 0060-pro.js |
| plainerForms | 1268 | 16 | — | 0060-pro.js |
| engineOpts | 1284 | 7 | — | 0060-pro.js |
| timeLimit | 1294 | 3 | — | 0060-pro.js |

### history

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fitHistory | 1312 | 14 | — | 0070-history.js |
| histLineCheck | 1352 | 16 | — | 0070-history.js |
| validAnsNo | 1368 | 1 | — | 0070-history.js |
| histNoOf | 1386 | 1 | — | 0070-history.js |
| numberLines | 1389 | 6 | histNo | 0070-history.js |
| ansSkip | 1403 | 1 | — | 0070-history.js |
| setAnsNos | 1412 | 4 | ansNos | 0070-history.js |
| ansOf | 1418 | 13 | — | 0070-history.js |
| ansFollowHistory | 1433 | 12 | — | 0070-history.js |
| ansNowIndex | 1446 | 6 | — | 0070-history.js |
| toAsk | 1467 | 1 | — | 0070-history.js |
| askUses | 1468 | 16 | — | 0070-history.js |
| saveHistoryNow | 1485 | 1 | — | 0070-history.js |
| trimHistory | 1488 | 6 | — | 0070-history.js |
| clip | 1500 | 1 | — | 0070-history.js |

### elements

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stickEnd | 1549 | 6 | histStickT | 0080-elements-1.js |
| histToEnd | 1555 | 1 | — | 0080-elements-1.js |
| histUser | 1556 | 1 | — | 0080-elements-1.js |
| pinHistHere | 1557 | 1 | histPinned | 0080-elements-1.js |
| markHistScrolled | 1583 | 4 | histScrolled | 0080-elements-1.js |
| autoFold | 1598 | 10 | autoFolded | 0080-elements-1.js |
| keysBackAtEnd | 1609 | 5 | histPinned, histStickTill, histStickY | 0080-elements-1.js |
| histTouchEnd | 1631 | 1 | histDragged, histFlingTill, histTouching, histUserTill | 0080-elements-1.js |
| keepHistEnd | 1637 | 5 | — | 0080-elements-1.js |
| pinchBusy | 1656 | 1 | — | 0080-elements-1.js |
| pinchApply | 1659 | 9 | — | 0080-elements-1.js |
| freezeLong | 1672 | 9 | — | 0080-elements-1.js |
| thawLong | 1681 | 1 | — | 0080-elements-1.js |
| bindPinch | 1682 | 26 | pinch, pinchDone, pinchTipTimer | 0080-elements-1.js |
| varText | 1792 | 1 | — | 0080-elements-1.js |
| makeKey | 1831 | 44 | — | 0080-elements-1.js |
| bindPress | 1878 | 26 | — | 0080-elements-1.js |
| openVarPop | 1907 | 14 | — | 0080-elements-1.js |
| closeVarPop | 1921 | 1 | — | 0080-elements-1.js |
| symPage | 1925 | 22 | — | 0080-elements-1.js |
| symFields | 1948 | 13 | — | 0080-elements-1.js |
| buildKeypad | 1965 | 41 | naturalRow, rpnKeys | 0080-elements-1.js |
| applyDualKeys | 2013 | 17 | dualKeys, page2 | 0080-elements-1.js |
| compactKeys | 2036 | 1 | — | 0080-elements-1.js |
| applyCompactKeys | 2037 | 12 | — | 0080-elements-1.js |
| foldKeys | 2056 | 16 | autoFolded, keysFolded | 0080-elements-1.js |
| bindKeySwipes | 2072 | 35 | — | 0080-elements-1.js |
| setPage | 2107 | 13 | page, page2 | 0080-elements-1.js |
| renderPage | 2120 | 13 | — | 0080-elements-1.js |
| updateToolbar | 2133 | 9 | — | 0080-elements-1.js |
| progOn | 2153 | 1 | — | 0080-elements-1.js |
| progDigitOk | 2154 | 4 | — | 0080-elements-1.js |
| progType | 2159 | 7 | — | 0080-elements-1.js |
| progInt | 2167 | 5 | — | 0080-elements-1.js |
| progParts | 2172 | 11 | — | 0080-elements-1.js |
| progBand | 2184 | 10 | progEl | 0080-elements-1.js |
| progSave | 2194 | 1 | — | 0080-elements-1.js |
| rpnClean | 2210 | 9 | — | 0080-elements-1.js |
| rpnItem | 2220 | 8 | — | 0080-elements-1.js |
| rpnLine | 2229 | 1 | — | 0080-elements-1.js |
| rpnFill | 2231 | 6 | — | 0080-elements-1.js |
| rpnRenumber | 2238 | 7 | — | 0080-elements-1.js |
| rpnAllowed | 2245 | 1 | — | 0080-elements-1.js |
| rpnSave | 2247 | 1 | — | 0080-elements-1.js |
| rpnSnap | 2248 | 1 | — | 0080-elements-1.js |
| rpnKey | 2252 | 7 | — | 0080-elements-1.js |
| rpnArg | 2262 | 14 | — | 0080-elements-1.js |
| rpnWork | 2279 | 8 | commitUnc | 0080-elements-1.js |
| histEditing | 2289 | 1 | — | 0080-elements-1.js |
| rpnTake | 2290 | 15 | — | 0080-elements-1.js |
| rpnOp | 2305 | 25 | rpnBusy | 0080-elements-1.js |
| rpnEnter | 2330 | 11 | rpnBusy | 0080-elements-1.js |
| rpnSwap | 2341 | 11 | rpnBusy | 0080-elements-1.js |
| rpnDrop | 2352 | 6 | — | 0080-elements-1.js |
| rpnUndo | 2358 | 7 | — | 0080-elements-1.js |
| rpnShown | 2369 | 12 | — | 0080-elements-1.js |
| rpnPaint | 2382 | 29 | rpnEl | 0080-elements-1.js |
| openProgKeys | 2413 | 6 | — | 0080-elements-1.js |
| progRefresh | 2420 | 5 | progLast | 0080-elements-1.js |
| progPaint | 2425 | 37 | — | 0080-elements-1.js |
| offerUndo | 2471 | 5 | undoText | 0080-elements-1.js |
| dropUndo | 2476 | 5 | undoText | 0080-elements-1.js |
| setExpr | 2494 | 8 | — | 0080-elements-1.js |
| tgt | 2506 | 1 | — | 0080-elements-1.js |
| targetChanged | 2507 | 1 | — | 0080-elements-1.js |
| boxSelected | 2509 | 1 | — | 0080-elements-1.js |
| insert | 2510 | 32 | — | 0080-elements-1.js |
| naturalKey | 2547 | 17 | — | 0080-elements-1.js |
| naturalMove | 2566 | 11 | — | 0080-elements-1.js |
| mlOn | 2584 | 1 | — | 0080-elements-1.js |
| mlLoad | 2585 | 10 | — | 0080-elements-1.js |
| mlSetup | 2596 | 29 | — | 0080-elements-1.js |
| mlTakeFocus | 2625 | 1 | — | 0080-elements-1.js |
| mlFromField | 2628 | 12 | — | 0080-elements-1.js |
| mlChanged | 2641 | 12 | — | 0080-elements-1.js |
| mlTidy | 2656 | 5 | — | 0080-elements-1.js |
| mlWords | 2662 | 5 | — | 0080-elements-1.js |
| mlTeX | 2672 | 15 | — | 0080-elements-1.js |
| mlInsert | 2688 | 11 | — | 0080-elements-1.js |
| mlAction | 2700 | 9 | — | 0080-elements-1.js |
| action | 2709 | 89 | — | 0080-elements-1.js |
| toggleKeyboard | 2799 | 12 | kbdMinH, kbdW | 0080-elements-1.js |
| fitText | 2917 | 14 | — | 0080-elements-1.js |
| autosize | 2931 | 19 | — | 0080-elements-1.js |
| wrapScroll | 2953 | 7 | — | 0080-elements-1.js |
| wrapWidth | 2960 | 15 | — | 0080-elements-1.js |
| revealX | 2975 | 15 | — | 0080-elements-1.js |
| focusExpr | 2990 | 10 | — | 0080-elements-1.js |
| fitKeyTabs | 3008 | 19 | — | 0085-key-tabs-fit.js |
| normalizeJa | 3040 | 7 | — | 0090-elements-2.js |
| normalizeExpr | 3056 | 7 | — | 0090-elements-2.js |
| normalizeField | 3063 | 7 | — | 0090-elements-2.js |
| noteField | 3080 | 9 | — | 0090-elements-2.js |
| stepField | 3089 | 13 | — | 0090-elements-2.js |
| syncTyping | 3104 | 1 | — | 0090-elements-2.js |
| exprChanged | 3105 | 19 | livePending, previewTimer | 0090-elements-2.js |
| withoutOpenTo | 3126 | 1 | — | 0090-elements-2.js |
| updateMathView | 3130 | 29 | — | 0090-elements-2.js |
| sameAsNotation | 3160 | 8 | — | 0090-elements-2.js |
| mathMarks | 3171 | 9 | — | 0090-elements-2.js |
| naturalSource | 3183 | 8 | — | 0090-elements-2.js |
| revealAt | 3191 | 10 | — | 0090-elements-2.js |
| revealIn | 3202 | 5 | — | 0090-elements-2.js |
| inputNotes | 3239 | 80 | — | 0090-elements-2.js |
| withNotes | 3320 | 10 | — | 0090-elements-2.js |
| previewFor | 3332 | 25 | — | 0090-elements-2.js |
| runPreview | 3357 | 31 | previewAgain, previewBusy | 0090-elements-2.js |
| displayText | 3394 | 16 | — | 0090-elements-2.js |
| shownText | 3411 | 6 | — | 0090-elements-2.js |
| displayResult | 3417 | 6 | — | 0090-elements-2.js |
| copyResultText | 3425 | 5 | — | 0090-elements-2.js |
| latexOf | 3433 | 31 | — | 0090-elements-2.js |
| unitsTeX | 3467 | 20 | — | 0090-elements-2.js |
| ungroupText | 3489 | 6 | — | 0090-elements-2.js |
| copyDisplayResult | 3495 | 4 | — | 0090-elements-2.js |
| resultText | 3499 | 4 | — | 0090-elements-2.js |
| splitMatrices | 3510 | 40 | — | 0090-elements-2.js |
| supText | 3563 | 1 | — | 0090-elements-2.js |
| topApprox | 3565 | 13 | — | 0090-elements-2.js |
| resultLines | 3579 | 7 | — | 0090-elements-2.js |
| hasUnits | 3587 | 1 | — | 0090-elements-2.js |
| noEndZeros | 3592 | 7 | — | 0090-elements-2.js |
| numberNodes | 3602 | 41 | — | 0090-elements-2.js |
| plainInto | 3644 | 13 | — | 0090-elements-2.js |
| groupText | 3663 | 14 | — | 0090-elements-2.js |
| mathWords | 3681 | 62 | mathWordsMade | 0090-elements-2.js |
| mathInto | 3745 | 8 | — | 0090-elements-2.js |
| mjLoad | 3759 | 18 | — | 0090-elements-2.js |
| mjRedraw | 3779 | 37 | mjChain | 0090-elements-2.js |
| resultLine | 3816 | 7 | — | 0090-elements-2.js |
| showResult | 3823 | 20 | — | 0090-elements-2.js |
| fitLines | 3845 | 27 | — | 0090-elements-2.js |
| mathResult | 3878 | 5 | — | 0090-elements-2.js |
| isMisplaced | 4018 | 1 | — | 0090-elements-2.js |
| ignoredNote | 4019 | 6 | — | 0090-elements-2.js |
| endsOpen | 4026 | 1 | — | 0090-elements-2.js |
| localMessage | 4027 | 13 | — | 0090-elements-2.js |
| sayable | 4048 | 1 | — | 0090-elements-2.js |
| POLE | 4049 | 1 | — | 0090-elements-2.js |
| UNDEFINED | 4050 | 1 | — | 0090-elements-2.js |
| typedCall | 4052 | 11 | — | 0090-elements-2.js |
| TOO_LARGE | 4063 | 1 | — | 0090-elements-2.js |

### Giac (2.1.0, feature/cas-giac, D-018 to D-020)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| casOn | 4076 | 1 | — | 0100-giac-1.js |
| casKind | 4077 | 15 | — | 0100-giac-1.js |
| casRuleForm | 4096 | 11 | — | 0100-giac-1.js |
| casUnsolved | 4108 | 7 | — | 0100-giac-1.js |
| casApproxOnly | 4118 | 6 | — | 0100-giac-1.js |
| casAntiOdd | 4128 | 10 | — | 0100-giac-1.js |
| casHint | 4139 | 13 | — | 0100-giac-1.js |
| casLoad | 4155 | 4 | — | 0100-giac-1.js |
| CAS_FAIL | 4159 | 9 | — | 0100-giac-1.js |
| casFailText | 4170 | 1 | — | 0100-giac-1.js |
| casPlain | 4177 | 1 | — | 0100-giac-1.js |
| casShownPlain | 4178 | 1 | — | 0100-giac-1.js |
| casPlainReply | 4183 | 6 | — | 0100-giac-1.js |
| casSame | 4191 | 5 | — | 0100-giac-1.js |
| casNum | 4212 | 6 | — | 0100-giac-1.js |
| casClose | 4220 | 5 | — | 0100-giac-1.js |
| ckVerdict | 4225 | 1 | — | 0100-giac-1.js |
| listOf | 4226 | 1 | — | 0100-giac-1.js |
| casCheck | 4227 | 107 | — | 0100-giac-1.js |
| casBoolNum | 4335 | 5 | — | 0100-giac-1.js |
| casDefinite | 4345 | 46 | — | 0100-giac-1.js |
| casPoleFail | 4397 | 28 | — | 0100-giac-1.js |
| casSidesFail | 4429 | 23 | — | 0100-giac-1.js |
| topSplit | 4453 | 9 | — | 0100-giac-1.js |
| casAngled | 4468 | 1 | — | 0100-giac-1.js |
| giacPairExact | 4474 | 12 | — | 0100-giac-1.js |
| casTry | 4486 | 130 | casUsed | 0100-giac-1.js |
| withGiac | 4621 | 19 | — | 0100-giac-1.js |
| undoneMessage | 4640 | 65 | — | 0100-giac-1.js |
| topArgs | 4706 | 10 | — | 0100-giac-1.js |
| engineForm | 4720 | 1 | — | 0100-giac-1.js |
| engineFormOutside | 4721 | 77 | — | 0100-giac-1.js |
| exactAgain | 4809 | 11 | — | 0100-giac-1.js |
| fixIntegral | 4820 | 31 | — | 0100-giac-1.js |
| QUANTITY | 4857 | 15 | — | 0100-giac-1.js |
| quantityName | 4872 | 1 | — | 0100-giac-1.js |
| dimText | 4874 | 12 | — | 0100-giac-1.js |
| mismatchNote | 4886 | 4 | — | 0100-giac-1.js |
| showUnitLine | 4891 | 25 | — | 0100-giac-1.js |
| showPreview | 4924 | 8 | livePending, liveRes | 0100-giac-1.js |
| squashExpr | 4936 | 1 | — | 0100-giac-1.js |
| sameAsTyped | 4937 | 1 | — | 0100-giac-1.js |
| showPreviewIn | 4938 | 36 | — | 0100-giac-1.js |
| inchHint | 4977 | 7 | — | 0100-giac-1.js |
| zeroPowIn | 4988 | 1 | — | 0100-giac-1.js |
| symbolNote | 4991 | 20 | — | 0100-giac-1.js |
| inchNote | 5011 | 11 | — | 0100-giac-1.js |
| cutMessage | 5023 | 6 | — | 0100-giac-1.js |
| commit | 5041 | 12 | committing, stopping | 0100-giac-1.js |
| commitWork | 5053 | 250 | busyTimer, commitWaiting, committing, histPinned, olderLeft, stopping | 0100-giac-1.js |
| keptOpts | 5318 | 1 | — | 0100-giac-1.js |
| keptStale | 5319 | 1 | — | 0100-giac-1.js |
| keptGoesOn | 5321 | 1 | — | 0100-giac-1.js |
| flashRecorded | 5325 | 7 | flashTimer | 0100-giac-1.js |
| keepLine | 5332 | 40 | kept, tapMarks | 0100-giac-1.js |
| keptFit | 5376 | 19 | — | 0100-giac-1.js |
| releaseKept | 5397 | 31 | kept | 0100-giac-1.js |
| keptCut | 5433 | 47 | — | 0100-giac-1.js |
| keptStillNewest | 5481 | 5 | — | 0100-giac-1.js |
| refreshDefined | 5504 | 8 | defCount | 0100-giac-1.js |
| saveArgs | 5514 | 16 | — | 0100-giac-1.js |
| definitionMade | 5530 | 27 | — | 0100-giac-1.js |
| setInput | 5557 | 8 | — | 0100-giac-1.js |
| hasAns | 5571 | 1 | — | 0110-giac-2.js |
| ansResolved | 5572 | 13 | — | 0110-giac-2.js |
| ansAgain | 5590 | 22 | ansLater | 0110-giac-2.js |
| announce | 5635 | 7 | — | 0110-giac-2.js |
| formBoxes | 5668 | 1 | — | 0110-giac-2.js |
| cfRow | 5670 | 1 | — | 0110-giac-2.js |
| cfCol | 5671 | 1 | — | 0110-giac-2.js |
| cfOp | 5672 | 1 | — | 0110-giac-2.js |
| cfBig | 5673 | 1 | — | 0110-giac-2.js |
| cfT | 5674 | 1 | — | 0110-giac-2.js |
| cfLbl | 5675 | 1 | — | 0110-giac-2.js |
| textWidth | 5775 | 1 | — | 0110-giac-2.js |
| cfTeX | 5777 | 1 | — | 0110-giac-2.js |
| renderTeX | 5778 | 4 | — | 0110-giac-2.js |
| scanBox | 5786 | 11 | — | 0110-giac-2.js |
| boxText | 5798 | 5 | — | 0110-giac-2.js |
| isName | 5803 | 1 | — | 0110-giac-2.js |
| asUnknown | 5806 | 5 | — | 0110-giac-2.js |
| formUnknown | 5814 | 1 | — | 0110-giac-2.js |
| formDefinedVar | 5816 | 9 | — | 0110-giac-2.js |
| formVar | 5826 | 5 | — | 0110-giac-2.js |
| formValue | 5831 | 10 | — | 0110-giac-2.js |
| eqNames | 5842 | 4 | — | 0110-giac-2.js |
| countEq | 5846 | 1 | — | 0110-giac-2.js |
| formProblems | 5848 | 36 | — | 0110-giac-2.js |
| formMissing | 5885 | 9 | — | 0110-giac-2.js |
| openForm | 5895 | 121 | editTarget | 0110-giac-2.js |
| makeFormBox | 6016 | 47 | editTarget | 0110-giac-2.js |
| parseMatrix | 6078 | 24 | — | 0110-giac-2.js |
| matrixLayout | 6102 | 50 | — | 0110-giac-2.js |
| saveMatrixCells | 6152 | 3 | — | 0110-giac-2.js |
| buildMatrixGrid | 6156 | 34 | editTarget | 0110-giac-2.js |
| cellPos | 6191 | 7 | — | 0110-giac-2.js |
| showCellPos | 6198 | 5 | — | 0110-giac-2.js |
| matrixExpr | 6203 | 26 | — | 0110-giac-2.js |
| equationsLayout | 6231 | 10 | — | 0110-giac-2.js |
| saveEqCells | 6241 | 1 | — | 0110-giac-2.js |
| buildEquations | 6242 | 34 | editTarget | 0110-giac-2.js |
| eqHint | 6276 | 2 | — | 0110-giac-2.js |
| removeEquation | 6278 | 10 | — | 0110-giac-2.js |
| eqVarNames | 6289 | 6 | — | 0110-giac-2.js |
| eqSide | 6296 | 5 | — | 0110-giac-2.js |
| solveExpr | 6301 | 13 | — | 0110-giac-2.js |
| matrixProblem | 6315 | 4 | — | 0110-giac-2.js |
| closeForm | 6319 | 11 | editTarget | 0110-giac-2.js |
| formNext | 6331 | 4 | — | 0110-giac-2.js |
| focusBox | 6338 | 8 | editTarget | 0110-giac-2.js |
| formMove | 6347 | 11 | — | 0110-giac-2.js |
| formEnter | 6361 | 17 | — | 0110-giac-2.js |
| formChanged | 6378 | 63 | — | 0110-giac-2.js |
| revealResult | 6445 | 14 | — | 0110-giac-2.js |
| formInsert | 6460 | 17 | — | 0110-giac-2.js |
| formCalculate | 6477 | 16 | editTarget | 0110-giac-2.js |
| formSnapshot | 6510 | 8 | — | 0110-giac-2.js |
| formRestore | 6518 | 8 | — | 0110-giac-2.js |
| formRemember | 6527 | 19 | — | 0110-giac-2.js |
| keepDraft | 6549 | 5 | — | 0110-giac-2.js |
| updateFormBar | 6554 | 5 | — | 0110-giac-2.js |
| formStep | 6560 | 14 | — | 0110-giac-2.js |
| formClear | 6574 | 10 | editTarget | 0110-giac-2.js |
| formMenu | 6585 | 23 | — | 0110-giac-2.js |
| matrixCells | 6609 | 10 | — | 0110-giac-2.js |
| setMatrixCells | 6619 | 12 | editTarget | 0110-giac-2.js |
| matrixEdit | 6632 | 8 | — | 0110-giac-2.js |
| pastedDecimals | 6649 | 11 | — | 0110-giac-2.js |
| pasteValue | 6662 | 6 | — | 0110-giac-2.js |
| ungroupPasted | 6670 | 10 | — | 0110-giac-2.js |
| pastedValues | 6681 | 12 | — | 0110-giac-2.js |
| pasteText | 6695 | 6 | — | 0110-giac-2.js |
| pasteChoice | 6701 | 60 | — | 0110-giac-2.js |
| pastedExpr | 6768 | 9 | — | 0110-giac-2.js |
| pasteToHistory | 6777 | 29 | — | 0110-giac-2.js |
| undoPasteToHistory | 6806 | 27 | — | 0110-giac-2.js |
| parseBlock | 6833 | 17 | — | 0110-giac-2.js |
| formPaste | 6850 | 42 | — | 0110-giac-2.js |
| splitTop | 6894 | 11 | — | 0110-giac-2.js |
| formFromExpr | 6905 | 41 | — | 0110-giac-2.js |
| markFaultyBox | 6948 | 8 | — | 0110-giac-2.js |
| hasX | 6962 | 1 | — | 0110-giac-2.js |
| hasVar | 6963 | 1 | — | 0110-giac-2.js |
| r6 | 6964 | 1 | — | 0110-giac-2.js |
| eqVars | 6965 | 4 | — | 0110-giac-2.js |
| formGraphable | 6969 | 19 | — | 0110-giac-2.js |
| resultNumbers | 6989 | 11 | — | 0110-giac-2.js |
| around | 7000 | 1 | — | 0110-giac-2.js |
| pairText | 7001 | 1 | — | 0110-giac-2.js |
| formGraph | 7002 | 83 | — | 0120-giac-3.js |
| plotMatrixRows | 7086 | 11 | — | 0120-giac-3.js |
| plotSystem | 7098 | 15 | — | 0120-giac-3.js |
| matrixRows | 7124 | 15 | — | 0120-giac-3.js |
| graphRoute | 7139 | 32 | — | 0120-giac-3.js |
| graphOf | 7171 | 23 | — | 0120-giac-3.js |
| graphLabel | 7195 | 2 | — | 0120-giac-3.js |
| plottable | 7202 | 3 | — | 0120-giac-3.js |
| updateNextBox | 7211 | 1 | — | 0120-giac-3.js |
| beforeClose | 7213 | 4 | — | 0120-giac-3.js |
| selectBox | 7219 | 17 | — | 0120-giac-3.js |
| firstPart | 7238 | 5 | — | 0120-giac-3.js |
| referenceParts | 7256 | 1 | — | 0120-giac-3.js |
| referenceText | 7257 | 1 | — | 0120-giac-3.js |
| replaceRefs | 7258 | 1 | — | 0120-giac-3.js |
| lineRefs | 7260 | 1 | — | 0120-giac-3.js |
| expandLineRefs | 7261 | 20 | — | 0120-giac-3.js |
| expandHistRefs | 7283 | 16 | — | 0120-giac-3.js |
| rowValue | 7304 | 7 | — | 0120-giac-3.js |
| insertText | 7314 | 7 | — | 0120-giac-3.js |
| wrapValue | 7321 | 12 | — | 0120-giac-3.js |
| shownRoundNote | 7335 | 7 | — | 0120-giac-3.js |
| roundHowText | 7343 | 5 | — | 0120-giac-3.js |
| legacyInsertText | 7349 | 20 | — | 0120-giac-3.js |
| approxDecimal | 7374 | 4 | — | 0120-giac-3.js |
| halfUlp | 7379 | 5 | — | 0120-giac-3.js |
| keptValue | 7391 | 7 | — | 0120-giac-3.js |
| applyUnc | 7400 | 10 | — | 0120-giac-3.js |
| settlePM | 7414 | 1 | — | 0120-giac-3.js |
| settleUnc | 7419 | 21 | — | 0120-giac-3.js |
| pmRight | 7458 | 1 | — | 0120-giac-3.js |
| NUM_APPROXED | 7459 | 1 | — | 0120-giac-3.js |
| lossKind | 7460 | 14 | — | 0120-giac-3.js |
| decNoEndZeros | 7475 | 1 | — | 0120-giac-3.js |
| lossFound | 7478 | 17 | — | 0120-giac-3.js |
| settleLoss | 7497 | 31 | — | 0120-giac-3.js |
| lossPreview | 7530 | 6 | — | 0120-giac-3.js |
| decParts | 7538 | 6 | — | 0120-giac-3.js |
| sigDigits | 7545 | 1 | — | 0120-giac-3.js |
| roundSig | 7547 | 12 | — | 0120-giac-3.js |
| decAgree | 7560 | 7 | — | 0120-giac-3.js |
| curPrecision | 7568 | 1 | — | 0120-giac-3.js |
| ansPrecision | 7572 | 1 | — | 0120-giac-3.js |
| ansBack | 7588 | 10 | ansLater | 0120-giac-3.js |
| bigGet | 7607 | 1 | — | 0120-giac-3.js |
| forgetWorked | 7610 | 1 | — | 0120-giac-3.js |
| bigTried | 7611 | 1 | — | 0120-giac-3.js |
| hpGet | 7612 | 1 | — | 0120-giac-3.js |
| selUnc | 7616 | 5 | — | 0120-giac-3.js |
| lineUsable | 7622 | 1 | — | 0120-giac-3.js |
| bigDecimal | 7624 | 3 | — | 0120-giac-3.js |
| shownDecimal | 7628 | 5 | — | 0120-giac-3.js |
| refApprox | 7634 | 10 | — | 0120-giac-3.js |
| refineRefs | 7648 | 30 | — | 0120-giac-3.js |
| lineAgain | 7683 | 1 | — | 0120-giac-3.js |
| bigExact | 7684 | 29 | — | 0120-giac-3.js |
| endsWithValue | 7726 | 11 | — | 0120-giac-3.js |
| startsWithValue | 7738 | 6 | — | 0120-giac-3.js |
| isFunctionName | 7744 | 4 | — | 0120-giac-3.js |
| insertResult | 7749 | 36 | tapRef | 0120-giac-3.js |
| addTapMark | 7787 | 9 | — | 0120-giac-3.js |
| dropTapMark | 7796 | 1 | tapMarks | 0120-giac-3.js |
| pruneTapMarks | 7798 | 6 | tapMarks | 0120-giac-3.js |
| tapMarkOf | 7804 | 1 | — | 0120-giac-3.js |
| paintTapMark | 7805 | 8 | — | 0120-giac-3.js |
| paintTapMarks | 7813 | 1 | — | 0120-giac-3.js |
| renderHistory | 7821 | 39 | histPinned, olderLeft | 0120-giac-3.js |
| drawOlderLater | 7860 | 4 | — | 0120-giac-3.js |
| drawOlder | 7864 | 14 | olderLeft | 0120-giac-3.js |
| drawAllOlder | 7879 | 1 | — | 0120-giac-3.js |
| prettyExpr | 7883 | 12 | — | 0120-giac-3.js |
| historyItem | 7896 | 61 | — | 0120-giac-3.js |
| fitResultBox | 7959 | 21 | — | 0120-giac-3.js |
| fitMatrices | 7985 | 16 | — | 0120-giac-3.js |
| oneItems | 8006 | 1 | — | 0120-giac-3.js |
| oneLinesOff | 8007 | 1 | — | 0120-giac-3.js |
| oneLineMay | 8008 | 11 | — | 0120-giac-3.js |
| oneLines | 8019 | 14 | — | 0120-giac-3.js |
| edgeFade | 8035 | 6 | — | 0120-giac-3.js |
| fadeSel | 8045 | 1 | — | 0120-giac-3.js |
| fadesIn | 8046 | 6 | — | 0120-giac-3.js |
| dropStrayClick | 8059 | 9 | — | 0120-giac-3.js |
| bindLongPress | 8068 | 22 | — | 0120-giac-3.js |
| placeNumbers | 8094 | 45 | numQ | 0120-giac-3.js |
| lineFsMax | 8145 | 1 | — | 0120-giac-3.js |
| lineFsApply | 8146 | 8 | — | 0120-giac-3.js |
| lineSizeSheet | 8154 | 34 | sheetResolve | 0120-giac-3.js |
| historyMenu | 8188 | 89 | — | 0120-giac-3.js |
| functionOfX | 8280 | 8 | — | 0120-giac-3.js |
| outerParens | 8289 | 9 | — | 0120-giac-3.js |

### next steps and details (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| nextSteps | 8308 | 57 | — | 0130-next-steps-and-details-1.js |
| moneyOf | 8367 | 7 | — | 0130-next-steps-and-details-1.js |
| toolWith | 8377 | 9 | — | 0130-next-steps-and-details-1.js |
| convertWith | 8387 | 13 | — | 0130-next-steps-and-details-1.js |
| runStep | 8400 | 4 | — | 0130-next-steps-and-details-1.js |
| runStepOnly | 8404 | 11 | — | 0130-next-steps-and-details-1.js |
| keepWithOpts | 8416 | 8 | — | 0130-next-steps-and-details-1.js |
| refreshSteps | 8427 | 3 | — | 0130-next-steps-and-details-1.js |
| refreshStepsNow | 8430 | 13 | — | 0130-next-steps-and-details-1.js |
| vtDec | 8450 | 6 | — | 0130-next-steps-and-details-1.js |
| vtScale | 8456 | 1 | — | 0130-next-steps-and-details-1.js |
| vtText | 8457 | 6 | — | 0130-next-steps-and-details-1.js |
| vtXs | 8464 | 25 | — | 0130-next-steps-and-details-1.js |
| vtValue | 8491 | 20 | — | 0130-next-steps-and-details-1.js |
| openValueTable | 8511 | 104 | — | 0130-next-steps-and-details-1.js |
| detailRows | 8624 | 35 | — | 0130-next-steps-and-details-1.js |
| openWhole | 8666 | 189 | wvCancel | 0130-next-steps-and-details-1.js |
| openDetails | 8855 | 64 | sheetResolve | 0130-next-steps-and-details-1.js |
| detailGraph | 8920 | 31 | — | 0130-next-steps-and-details-1.js |
| unitRows | 8952 | 20 | — | 0130-next-steps-and-details-1.js |
| rowActions | 8972 | 7 | — | 0130-next-steps-and-details-1.js |
| stepSplit | 10084 | 12 | — | 0140-next-steps-and-details-2.js |
| stepRaw | 10096 | 22 | — | 0140-next-steps-and-details-2.js |
| stepFits | 10119 | 2 | — | 0140-next-steps-and-details-2.js |
| factoredAnswer | 10122 | 1 | — | 0140-next-steps-and-details-2.js |
| stepJob | 10126 | 16 | — | 0140-next-steps-and-details-2.js |
| STEP_OPTS | 10143 | 1 | — | 0140-next-steps-and-details-2.js |
| stepNum | 10144 | 12 | — | 0140-next-steps-and-details-2.js |
| stepValues | 10156 | 9 | — | 0140-next-steps-and-details-2.js |
| stepCheck | 10167 | 60 | — | 0140-next-steps-and-details-2.js |
| stepCheck2 | 10229 | 37 | — | 0140-next-steps-and-details-2.js |
| openSteps | 10268 | 114 | histPinned, sheetResolve | 0140-next-steps-and-details-2.js |
| historyChanged | 10383 | 7 | — | 0140-next-steps-and-details-2.js |

### a line of the history edited in place (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| showFromBand | 10425 | 7 | fromBand | 0150-a-line-of-the.js |
| hideFromBand | 10432 | 1 | fromBand | 0150-a-line-of-the.js |
| editFromBand | 10433 | 8 | — | 0150-a-line-of-the.js |
| ANGLE_NAME | 10446 | 1 | — | 0150-a-line-of-the.js |
| lineOpts | 10447 | 1 | — | 0150-a-line-of-the.js |
| angleNote | 10448 | 6 | — | 0150-a-line-of-the.js |
| startHistEdit | 10454 | 26 | histEdit | 0150-a-line-of-the.js |
| markEditing | 10480 | 1 | — | 0150-a-line-of-the.js |
| syncLiveRow | 10488 | 59 | — | 0150-a-line-of-the.js |
| liveCell | 10554 | 41 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| fromCell | 10596 | 7 | — | 0150-a-line-of-the.js |
| caretX | 10605 | 1 | — | 0150-a-line-of-the.js |
| liveCaret | 10614 | 9 | — | 0150-a-line-of-the.js |
| liveCellOff | 10623 | 7 | liveCellOn, liveComposing | 0150-a-line-of-the.js |
| cellSpot | 10633 | 14 | — | 0150-a-line-of-the.js |
| revealCaret | 10647 | 16 | histPinned | 0150-a-line-of-the.js |
| queueLive | 10663 | 1 | liveQ | 0150-a-line-of-the.js |
| endHistEdit | 10668 | 11 | histEdit | 0150-a-line-of-the.js |
| defName | 10680 | 1 | — | 0150-a-line-of-the.js |
| escRe | 10681 | 1 | — | 0150-a-line-of-the.js |
| usesName | 10682 | 1 | — | 0150-a-line-of-the.js |
| ansUses | 10684 | 1 | — | 0150-a-line-of-the.js |
| keptUses | 10687 | 1 | — | 0150-a-line-of-the.js |
| refsAt | 10691 | 1 | — | 0150-a-line-of-the.js |
| ansGone | 10694 | 10 | — | 0150-a-line-of-the.js |
| ansIdx | 10705 | 1 | — | 0150-a-line-of-the.js |
| withAns | 10706 | 13 | — | 0150-a-line-of-the.js |
| editRefs | 10723 | 8 | — | 0150-a-line-of-the.js |
| snapEntry | 10738 | 1 | — | 0150-a-line-of-the.js |
| putEntry | 10739 | 1 | — | 0150-a-line-of-the.js |
| recalcLine | 10741 | 33 | — | 0150-a-line-of-the.js |
| hasHistoryRoom | 10779 | 14 | — | 0150-a-line-of-the.js |
| editDependents | 10795 | 17 | — | 0150-a-line-of-the.js |
| isAnsNow | 10815 | 1 | — | 0150-a-line-of-the.js |
| engineAsHistory | 10816 | 11 | — | 0150-a-line-of-the.js |
| redrawEntries | 10827 | 9 | — | 0150-a-line-of-the.js |
| revealHistLine | 10840 | 33 | histPinned, histReveal | 0150-a-line-of-the.js |
| flashLines | 10874 | 11 | — | 0150-a-line-of-the.js |
| applyHistEdit | 10888 | 139 | histEdit | 0150-a-line-of-the.js |
| tapButton | 11028 | 6 | — | 0150-a-line-of-the.js |
| sheet | 11037 | 18 | sheetResolve | 0150-a-line-of-the.js |
| closeSheet | 11055 | 9 | sheetResolve | 0150-a-line-of-the.js |
| confirmSheet | 11064 | 3 | — | 0150-a-line-of-the.js |
| MOVED | 11085 | 6 | — | 0150-a-line-of-the.js |
| buildDrawer | 11091 | 21 | — | 0150-a-line-of-the.js |
| openDrawer | 11112 | 6 | — | 0150-a-line-of-the.js |
| closeDrawer | 11118 | 8 | — | 0150-a-line-of-the.js |
| historyActions | 11128 | 12 | — | 0150-a-line-of-the.js |
| menuAction | 11143 | 24 | — | 0150-a-line-of-the.js |
| emptyHistoryToast | 11175 | 5 | — | 0150-a-line-of-the.js |
| clearAllHistory | 11180 | 38 | clearUndo, histNo | 0150-a-line-of-the.js |
| remapRefsOutside | 11219 | 15 | undoText | 0150-a-line-of-the.js |
| panel | 11238 | 38 | — | 0150-a-line-of-the.js |
| pinAnswer | 11282 | 64 | — | 0150-a-line-of-the.js |
| fitTitle | 11349 | 7 | — | 0150-a-line-of-the.js |
| closePanel | 11357 | 12 | — | 0150-a-line-of-the.js |

### examples

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| takeNextOpts | 11377 | 1 | nextOpts | 0160-examples.js |
| STARTERS | 11382 | 14 | — | 0160-examples.js |
| runStarter | 11396 | 6 | nextOpts | 0160-examples.js |
| useExample | 11546 | 5 | — | 0160-examples.js |
| openExamples | 11551 | 31 | — | 0160-examples.js |

### catalogs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| loadCatalog | 11585 | 29 | — | 0170-catalogs.js |
| addRegionCurrency | 11620 | 7 | — | 0170-catalogs.js |
| catName | 11664 | 1 | — | 0170-catalogs.js |
| openCatalog | 11783 | 73 | — | 0170-catalogs.js |
| catalogRow | 11856 | 31 | — | 0170-catalogs.js |
| functionTemplate | 11889 | 11 | — | 0170-catalogs.js |
| useItem | 11900 | 5 | — | 0170-catalogs.js |
| unitText | 11942 | 5 | — | 0170-catalogs.js |
| loadSugData | 11947 | 7 | sugLoading | 0170-catalogs.js |
| buildSugData | 11954 | 26 | sugData | 0170-catalogs.js |
| sugContext | 11982 | 16 | — | 0170-catalogs.js |
| lookupUnit | 11998 | 15 | — | 0170-catalogs.js |
| unitsIn | 12015 | 14 | — | 0170-catalogs.js |
| unitNote | 12029 | 1 | — | 0170-catalogs.js |
| conversionChips | 12031 | 13 | — | 0170-catalogs.js |
| nameChips | 12046 | 40 | — | 0170-catalogs.js |
| unitCategory | 12087 | 4 | — | 0170-catalogs.js |
| showSuggest | 12091 | 11 | — | 0170-catalogs.js |
| applySuggest | 12103 | 16 | — | 0170-catalogs.js |
| ARG_WORDS | 12124 | 40 | — | 0170-catalogs.js |
| ARG_FUNCS | 12166 | 62 | — | 0170-catalogs.js |
| argContext | 12233 | 18 | — | 0170-catalogs.js |
| updateArgHint | 12251 | 31 | ahHidden, ahOpen | 0170-catalogs.js |
| updateSuggest | 12286 | 12 | — | 0170-catalogs.js |

### plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| kindName | 12314 | 1 | — | 0180-plot.js |
| topParts | 12316 | 12 | — | 0180-plot.js |
| topEquals | 12329 | 9 | — | 0180-plot.js |
| lineItems | 12341 | 28 | — | 0180-plot.js |
| equal2dKey | 12373 | 1 | — | 0180-plot.js |
| equal2dFor | 12374 | 9 | — | 0180-plot.js |
| plotItems | 12383 | 7 | — | 0180-plot.js |
| itemDefines | 12393 | 1 | — | 0180-plot.js |
| boxKind | 12407 | 1 | — | 0180-plot.js |
| tRange | 12409 | 1 | — | 0180-plot.js |
| sampleCurve | 12411 | 27 | — | 0180-plot.js |
| marchCells | 12440 | 48 | — | 0180-plot.js |
| gridAxis | 12488 | 1 | — | 0180-plot.js |
| computeImplicit | 12490 | 50 | — | 0180-plot.js |
| implicitWindow | 12541 | 8 | — | 0180-plot.js |
| shownExpr | 12552 | 1 | — | 0180-plot.js |
| setItems | 12553 | 28 | — | 0180-plot.js |

### sliders (1.15.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| slIsLetter | 12593 | 1 | — | 0190-sliders.js |
| sliderLetters | 12595 | 13 | — | 0190-sliders.js |
| withSliders | 12609 | 4 | — | 0190-sliders.js |
| sliderOf | 12616 | 9 | — | 0190-sliders.js |
| sliderSet | 12625 | 5 | — | 0190-sliders.js |
| sliderNum | 12631 | 5 | — | 0190-sliders.js |
| sliderValues | 12636 | 5 | — | 0190-sliders.js |
| sliderShown | 12641 | 1 | — | 0190-sliders.js |
| sliderBox | 12644 | 125 | sheetResolve | 0190-sliders.js |
| sliderRedraw2d | 12770 | 22 | — | 0190-sliders.js |
| sliderGif | 12794 | 39 | — | 0190-sliders.js |
| frameWithBand | 12834 | 12 | — | 0190-sliders.js |
| closedCurve | 12848 | 6 | — | 0190-sliders.js |
| selfCrossings | 12860 | 35 | — | 0190-sliders.js |
| crossesItself | 12895 | 38 | — | 0190-sliders.js |
| overlapShare | 12936 | 36 | — | 0190-sliders.js |
| curvesBoxOf | 12972 | 1 | — | 0190-sliders.js |
| curveValue | 12973 | 14 | — | 0190-sliders.js |
| curveToolsChanged | 12987 | 23 | — | 0190-sliders.js |
| computeCurves | 13010 | 9 | — | 0190-sliders.js |
| curvesBox | 13020 | 8 | — | 0190-sliders.js |
| drawCurves | 13028 | 19 | — | 0190-sliders.js |
| nearestCurvePoint | 13048 | 10 | — | 0190-sliders.js |
| openPlot | 13058 | 197 | — | 0190-sliders.js |
| openPlotWith | 13263 | 30 | — | 0190-sliders.js |
| askEngine | 13299 | 4 | — | 0190-sliders.js |
| numValue | 13307 | 4 | — | 0190-sliders.js |
| exactText | 13312 | 4 | — | 0190-sliders.js |
| applyPending | 13317 | 45 | — | 0190-sliders.js |
| compute | 13362 | 92 | — | 0190-sliders.js |
| autoView | 13454 | 50 | — | 0190-sliders.js |
| ctlRoom | 13505 | 4 | — | 0190-sliders.js |
| withoutRoom | 13510 | 5 | — | 0190-sliders.js |
| gifRoom | 13516 | 5 | — | 0190-sliders.js |
| niceStep | 13521 | 6 | — | 0190-sliders.js |
| engineNum | 13528 | 3 | — | 0190-sliders.js |
| fmt | 13532 | 7 | — | 0190-sliders.js |
| gridValues | 13541 | 8 | — | 0190-sliders.js |
| viewOk | 13550 | 4 | — | 0190-sliders.js |
| draw | 13554 | 108 | — | 0190-sliders.js |
| drawAreaEdges | 13665 | 27 | — | 0190-sliders.js |
| shortValue | 13694 | 10 | — | 0190-sliders.js |
| zoom | 13704 | 11 | — | 0190-sliders.js |
| setupPlotGestures | 13735 | 134 | — | 0190-sliders.js |
| showPoint | 13869 | 22 | — | 0190-sliders.js |

### calculus in the 2D graph

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildCalc2d | 13895 | 45 | — | 0200-calculus-in-the-2d.js |
| measRound | 13944 | 1 | — | 0200-calculus-in-the-2d.js |
| measShow | 13945 | 4 | — | 0200-calculus-in-the-2d.js |
| measAnswer | 13950 | 13 | — | 0200-calculus-in-the-2d.js |
| measBegin | 13966 | 4 | — | 0200-calculus-in-the-2d.js |
| measSeen | 13970 | 1 | — | 0200-calculus-in-the-2d.js |
| buildMeasure2d | 13971 | 14 | — | 0200-calculus-in-the-2d.js |
| measTap | 13986 | 27 | — | 0200-calculus-in-the-2d.js |
| calcFunctionsChanged | 14013 | 6 | — | 0200-calculus-in-the-2d.js |
| drawTangent | 14023 | 17 | — | 0200-calculus-in-the-2d.js |
| markFeatures | 14044 | 42 | — | 0200-calculus-in-the-2d.js |

### integrals for lengths, areas, volumes and surfaces (exact or numeric)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| iOpts | 14096 | 1 | — | 0210-integrals-for-lengths-areas.js |
| sampleOpts | 14100 | 1 | — | 0210-integrals-for-lengths-areas.js |
| fullTurn | 14101 | 1 | — | 0210-integrals-for-lengths-areas.js |
| subXY | 14103 | 6 | — | 0210-integrals-for-lengths-areas.js |
| absBars | 14112 | 10 | — | 0210-integrals-for-lengths-areas.js |
| recipSqrt | 14123 | 10 | — | 0210-integrals-for-lengths-areas.js |
| symText | 14134 | 6 | — | 0210-integrals-for-lengths-areas.js |
| exactIntegral | 14145 | 22 | — | 0210-integrals-for-lengths-areas.js |
| sumVector | 14169 | 8 | — | 0210-integrals-for-lengths-areas.js |
| tsIntegral | 14182 | 19 | — | 0210-integrals-for-lengths-areas.js |
| tsResult | 14203 | 7 | — | 0210-integrals-for-lengths-areas.js |
| trustedDigits | 14210 | 1 | — | 0210-integrals-for-lengths-areas.js |
| gkParts | 14217 | 13 | — | 0210-integrals-for-lengths-areas.js |
| tsAnnulus | 14236 | 18 | — | 0210-integrals-for-lengths-areas.js |
| tsDisk | 14254 | 1 | — | 0210-integrals-for-lengths-areas.js |
| roundIntegrand | 14256 | 11 | — | 0210-integrals-for-lengths-areas.js |
| simpsonRect | 14269 | 27 | — | 0210-integrals-for-lengths-areas.js |
| fmtV | 14296 | 1 | — | 0210-integrals-for-lengths-areas.js |
| bestValue | 14298 | 4 | — | 0210-integrals-for-lengths-areas.js |
| sumValues | 14303 | 13 | — | 0210-integrals-for-lengths-areas.js |
| shownValue | 14316 | 1 | — | 0210-integrals-for-lengths-areas.js |
| valueShown | 14324 | 1 | — | 0210-integrals-for-lengths-areas.js |
| exactForm | 14326 | 6 | — | 0210-integrals-for-lengths-areas.js |

### only where the functions have real values (1.9.3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| simpleIn | 14345 | 22 | — | 0220-only-where-the-functions.js |
| realSamples | 14368 | 5 | — | 0220-only-where-the-functions.js |
| nonRealAt | 14374 | 5 | — | 0220-only-where-the-functions.js |
| realEdge | 14381 | 16 | — | 0220-only-where-the-functions.js |
| realIntervals | 14400 | 25 | — | 0220-only-where-the-functions.js |
| intersectParts | 14426 | 8 | — | 0220-only-where-the-functions.js |
| realParts | 14438 | 12 | — | 0220-only-where-the-functions.js |
| rangeNums | 14451 | 6 | — | 0220-only-where-the-functions.js |
| partsText | 14458 | 1 | — | 0220-only-where-the-functions.js |
| realNote | 14459 | 2 | — | 0220-only-where-the-functions.js |
| noRealText | 14461 | 1 | — | 0220-only-where-the-functions.js |
| infiniteText | 14462 | 1 | — | 0220-only-where-the-functions.js |
| symInfo | 14468 | 14 | — | 0220-only-where-the-functions.js |
| curveLength | 14485 | 24 | — | 0220-only-where-the-functions.js |
| computeLength | 14512 | 62 | — | 0220-only-where-the-functions.js |

### area (2D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildArea2d | 14580 | 56 | — | 0230-area.js |
| syncAreaBox | 14637 | 8 | — | 0230-area.js |
| setAreaOpen | 14647 | 11 | — | 0230-area.js |
| revToggled | 14660 | 11 | — | 0230-area.js |
| revFailed | 14679 | 6 | — | 0230-area.js |
| revLit | 14685 | 1 | — | 0230-area.js |
| revTo3d | 14686 | 25 | — | 0230-area.js |
| revHint | 14713 | 5 | — | 0230-area.js |
| revReady | 14720 | 7 | — | 0230-area.js |
| buildShapes | 14731 | 27 | — | 0230-area.js |
| buildShapes2d | 14758 | 1 | — | 0230-area.js |
| drawShape2d | 14761 | 10 | — | 0230-area.js |
| areaFunctionsChanged | 14772 | 19 | — | 0230-area.js |
| areaG | 14791 | 1 | — | 0230-area.js |
| areaTyped | 14795 | 1 | — | 0230-area.js |
| areaPairChanged | 14796 | 64 | — | 0230-area.js |
| areaEdgeMoved | 14863 | 16 | — | 0230-area.js |
| findCrossings | 14881 | 32 | — | 0230-area.js |
| niceNumber | 14915 | 14 | — | 0230-area.js |
| short | 14929 | 1 | — | 0230-area.js |
| numberPart | 14931 | 4 | — | 0230-area.js |
| splitRoots | 14936 | 8 | — | 0230-area.js |
| computeArea | 14947 | 10 | — | 0230-area.js |
| areaKey | 14958 | 4 | — | 0230-area.js |
| showAreaMode | 14962 | 7 | — | 0230-area.js |
| setAreaMode | 14969 | 11 | — | 0230-area.js |
| revealArea | 14981 | 9 | — | 0230-area.js |
| computeAreaOnly | 14991 | 72 | — | 0230-area.js |
| numberPartVec | 15063 | 1 | — | 0230-area.js |
| seriesY | 15066 | 11 | — | 0230-area.js |
| drawArea | 15077 | 88 | — | 0230-area.js |
| fmtK | 15166 | 5 | — | 0230-area.js |
| revState | 15172 | 4 | — | 0230-area.js |
| revUndoable | 15176 | 12 | — | 0230-area.js |
| revRestore | 15188 | 7 | — | 0230-area.js |
| revOpen | 15196 | 1 | — | 0230-area.js |

### solids of revolution (2D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| revParen | 15215 | 1 | — | 0240-solids-of-revolution.js |
| revMinus | 15216 | 1 | — | 0240-solids-of-revolution.js |
| revPretty | 15218 | 1 | — | 0240-solids-of-revolution.js |
| revArc | 15223 | 9 | — | 0240-solids-of-revolution.js |
| revAt | 15233 | 1 | — | 0240-solids-of-revolution.js |
| revSolve | 15236 | 9 | — | 0240-solids-of-revolution.js |
| revCuts | 15249 | 33 | — | 0240-solids-of-revolution.js |
| revSamplesOf | 15283 | 6 | — | 0240-solids-of-revolution.js |
| revPieces | 15290 | 5 | — | 0240-solids-of-revolution.js |
| revIntegral | 15298 | 19 | — | 0240-solids-of-revolution.js |
| revConst | 15318 | 5 | — | 0240-solids-of-revolution.js |
| revSolid | 15328 | 3 | — | 0240-solids-of-revolution.js |
| revWashers | 15332 | 54 | — | 0240-solids-of-revolution.js |
| pieceCuts | 15387 | 1 | — | 0240-solids-of-revolution.js |
| revShells | 15389 | 137 | — | 0240-solids-of-revolution.js |
| revSymmetric | 15527 | 13 | — | 0240-solids-of-revolution.js |
| computeSections | 15554 | 77 | — | 0240-solids-of-revolution.js |
| buildRevolution | 15634 | 141 | — | 0240-solids-of-revolution.js |
| revPappus | 15778 | 30 | — | 0240-solids-of-revolution.js |
| revRow | 15810 | 11 | — | 0240-solids-of-revolution.js |
| revShow | 15823 | 4 | — | 0240-solids-of-revolution.js |
| revCurves | 15839 | 1 | — | 0240-solids-of-revolution.js |
| canTurn | 15840 | 1 | — | 0240-solids-of-revolution.js |
| noFnReason | 15842 | 11 | — | 0240-solids-of-revolution.js |
| syncCurveMode | 15854 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidExprs | 15867 | 6 | — | 0240-solids-of-revolution.js |
| radValue | 15874 | 4 | — | 0240-solids-of-revolution.js |
| radText | 15878 | 5 | — | 0240-solids-of-revolution.js |
| curveSolidShape | 15889 | 204 | — | 0240-solids-of-revolution.js |
| curveEnd | 16095 | 16 | — | 0240-solids-of-revolution.js |
| computeCurveSolid | 16112 | 163 | iRad | 0240-solids-of-revolution.js |
| curveSurfRows | 16278 | 18 | — | 0240-solids-of-revolution.js |
| noSurfText | 16296 | 1 | — | 0240-solids-of-revolution.js |
| halfAngleSpeed | 16299 | 22 | — | 0240-solids-of-revolution.js |
| halfAnglePieces | 16323 | 18 | — | 0240-solids-of-revolution.js |
| curveSpeed | 16343 | 5 | — | 0240-solids-of-revolution.js |
| drawCurveSolid | 16350 | 23 | — | 0240-solids-of-revolution.js |
| curveSolid3d | 16375 | 11 | — | 0240-solids-of-revolution.js |
| curveSolidModel | 16388 | 64 | — | 0240-solids-of-revolution.js |
| computeRevolution | 16454 | 112 | — | 0240-solids-of-revolution.js |
| drawRevAxis | 16568 | 28 | — | 0240-solids-of-revolution.js |

### partial derivatives (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| partialOf | 16603 | 13 | — | 0250-partial-derivatives.js |
| buildPartial3d | 16616 | 30 | — | 0250-partial-derivatives.js |
| partialSurfacesChanged | 16646 | 8 | — | 0250-partial-derivatives.js |

### volume (3D graph)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SHAPES3D | 16668 | 1 | — | 0260-volume.js |
| shapeTo3d | 16670 | 7 | — | 0260-volume.js |
| buildVolume3d | 16677 | 143 | — | 0260-volume.js |
| volumeAuto | 16822 | 10 | — | 0260-volume.js |
| volumeAndSurface | 16834 | 6 | — | 0260-volume.js |
| drawSphere | 16842 | 25 | — | 0260-volume.js |
| clearVolume | 16868 | 8 | — | 0260-volume.js |
| setVolumeShade | 16878 | 15 | — | 0260-volume.js |
| solidNow | 16901 | 7 | — | 0260-volume.js |
| showSolidValues | 16908 | 17 | — | 0260-volume.js |
| solidRefresh | 16926 | 4 | — | 0260-volume.js |
| closeVolumeBox | 16931 | 6 | — | 0260-volume.js |
| volumeSurfacesChanged | 16938 | 30 | — | 0260-volume.js |
| volumeSetup | 16969 | 10 | — | 0260-volume.js |
| realRegion | 16989 | 9 | — | 0260-volume.js |
| findRealRegion | 16998 | 58 | — | 0260-volume.js |
| signChanges | 17057 | 9 | — | 0260-volume.js |
| polar | 17066 | 1 | — | 0260-volume.js |
| regionExpr | 17069 | 6 | — | 0260-volume.js |
| regionNumeric | 17077 | 10 | — | 0260-volume.js |
| regionDigits | 17088 | 1 | — | 0260-volume.js |
| regionExact | 17094 | 1 | — | 0260-volume.js |
| regionIntegral | 17097 | 9 | — | 0260-volume.js |
| aboutValue | 17107 | 1 | — | 0260-volume.js |
| computeVolume | 17110 | 32 | — | 0260-volume.js |
| encOffer | 17145 | 9 | — | 0260-volume.js |
| computeSurface | 17156 | 64 | — | 0260-volume.js |
| encD | 17243 | 1 | — | 0260-volume.js |
| encGrid | 17245 | 5 | — | 0260-volume.js |
| encParts | 17251 | 22 | — | 0260-volume.js |
| encEdge | 17275 | 14 | — | 0260-volume.js |
| nearSimples | 17290 | 12 | — | 0260-volume.js |
| nearSimple | 17302 | 1 | — | 0260-volume.js |
| shiftSq | 17304 | 1 | — | 0260-volume.js |
| encValues | 17306 | 1 | — | 0260-volume.js |
| encRound | 17308 | 39 | — | 0260-volume.js |
| encRect | 17349 | 33 | — | 0260-volume.js |
| encSum | 17384 | 28 | — | 0260-volume.js |
| encNumeric | 17414 | 6 | — | 0260-volume.js |
| encText | 17421 | 12 | — | 0260-volume.js |
| encExpr | 17435 | 13 | — | 0260-volume.js |
| encIntegral | 17450 | 20 | — | 0260-volume.js |
| encRegion | 17473 | 34 | — | 0260-volume.js |
| computeEnclosed | 17508 | 73 | — | 0260-volume.js |

### regions given by formulas (3D graph, 1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| AND_WORD | 17598 | 1 | — | 0270-regions-given-by-formulas.js |
| CUS_DEF | 17599 | 2 | — | 0270-regions-given-by-formulas.js |
| parseIneqs | 17613 | 16 | — | 0270-regions-given-by-formulas.js |
| cusP | 17630 | 1 | — | 0270-regions-given-by-formulas.js |
| customRegion | 17632 | 97 | — | 0270-regions-given-by-formulas.js |
| ineqPieces | 17731 | 69 | — | 0270-regions-given-by-formulas.js |
| tsGrid | 17803 | 17 | — | 0270-regions-given-by-formulas.js |
| TS_T | 17820 | 1 | — | 0270-regions-given-by-formulas.js |
| TS_W | 17820 | 1 | — | 0270-regions-given-by-formulas.js |
| pieceExpr | 17822 | 7 | — | 0270-regions-given-by-formulas.js |
| pieceGrid | 17829 | 14 | — | 0270-regions-given-by-formulas.js |
| pieceText | 17844 | 7 | — | 0270-regions-given-by-formulas.js |
| cusBest | 17852 | 4 | — | 0270-regions-given-by-formulas.js |
| cusIntegral | 17858 | 32 | — | 0270-regions-given-by-formulas.js |
| cusGridIntegral | 17892 | 9 | — | 0270-regions-given-by-formulas.js |
| cusShade | 17902 | 11 | — | 0270-regions-given-by-formulas.js |
| computeCustom | 17914 | 80 | — | 0270-regions-given-by-formulas.js |
| encFits | 17998 | 1 | — | 0270-regions-given-by-formulas.js |
| plotExprs | 18004 | 17 | — | 0270-regions-given-by-formulas.js |
| plotNote | 18022 | 12 | — | 0270-regions-given-by-formulas.js |

### samples for the graphs

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| sampleExprs | 18095 | 1 | — | 0280-samples-for-the-graphs.js |
| thumbContext | 18097 | 8 | — | 0280-samples-for-the-graphs.js |
| thumbCurve | 18106 | 25 | — | 0280-samples-for-the-graphs.js |
| thumb2d | 18131 | 29 | — | 0280-samples-for-the-graphs.js |
| thumb3d | 18162 | 65 | — | 0280-samples-for-the-graphs.js |
| buildSamples | 18228 | 17 | — | 0280-samples-for-the-graphs.js |
| seeGraphFrom | 18248 | 13 | — | 0280-samples-for-the-graphs.js |
| drawSample2d | 18261 | 4 | — | 0280-samples-for-the-graphs.js |
| lnum | 18272 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonDot | 18273 | 6 | — | 0280-samples-for-the-graphs.js |
| fact | 18279 | 1 | — | 0280-samples-for-the-graphs.js |
| lessonKey | 18329 | 1 | — | 0280-samples-for-the-graphs.js |
| drawLesson2d | 18330 | 5 | — | 0280-samples-for-the-graphs.js |
| lessonUpdate | 18336 | 23 | — | 0280-samples-for-the-graphs.js |
| lessonKeep | 18360 | 9 | — | 0280-samples-for-the-graphs.js |
| drawSample3d | 18369 | 18 | — | 0280-samples-for-the-graphs.js |

### 3D plot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| VIEWS3D | 18400 | 6 | — | 0290-3d-plot-1.js |
| resetView3d | 18407 | 1 | — | 0290-3d-plot-1.js |
| endTurn3d | 18410 | 6 | — | 0290-3d-plot-1.js |
| setView3d | 18417 | 17 | — | 0290-3d-plot-1.js |
| closeViewMenu3d | 18435 | 4 | — | 0290-3d-plot-1.js |
| toggleViewMenu3d | 18439 | 13 | — | 0290-3d-plot-1.js |
| keptLines | 18462 | 6 | — | 0290-3d-plot-1.js |
| viridis | 18469 | 5 | — | 0290-3d-plot-1.js |
| hexRgb | 18474 | 1 | — | 0290-3d-plot-1.js |
| build3d | 18475 | 179 | — | 0290-3d-plot-1.js |
| zRange3d | 18655 | 11 | — | 0290-3d-plot-1.js |
| openPlot3dWith | 18668 | 49 | — | 0290-3d-plot-1.js |
| endRev3d | 18718 | 6 | — | 0290-3d-plot-1.js |
| showBack3d | 18726 | 9 | — | 0290-3d-plot-1.js |
| openSolid3d | 18742 | 32 | — | 0290-3d-plot-1.js |
| showModel3d | 18776 | 16 | — | 0290-3d-plot-1.js |
| realHost | 18794 | 1 | — | 0290-3d-plot-1.js |
| syncRealRow | 18795 | 5 | — | 0290-3d-plot-1.js |
| loadReal | 18802 | 4 | — | 0290-3d-plot-1.js |
| realMesh | 18808 | 11 | — | 0290-3d-plot-1.js |
| realTexts | 18820 | 5 | — | 0290-3d-plot-1.js |
| openReal | 18825 | 11 | — | 0290-3d-plot-1.js |
| realArrived | 18840 | 18 | realLast | 0290-3d-plot-1.js |
| syncSecRow | 18859 | 16 | — | 0290-3d-plot-1.js |
| syncSeeRow | 18880 | 47 | — | 0290-3d-plot-1.js |
| seeSomething | 18930 | 10 | — | 0290-3d-plot-1.js |
| labText | 18941 | 1 | — | 0290-3d-plot-1.js |
| levelStep | 18944 | 1 | — | 0290-3d-plot-1.js |
| syncLevelRow | 18945 | 9 | — | 0290-3d-plot-1.js |
| setLevel3d | 18956 | 13 | — | 0290-3d-plot-1.js |
| modelValuesChanged | 18971 | 4 | — | 0290-3d-plot-1.js |
| startFill | 18976 | 17 | — | 0290-3d-plot-1.js |
| endModel3d | 18995 | 13 | — | 0290-3d-plot-1.js |
| nearLevel3d | 19010 | 16 | — | 0290-3d-plot-1.js |
| DIG_KINDS | 19039 | 1 | — | 0290-3d-plot-1.js |
| DIG_DEF | 19041 | 1 | — | 0290-3d-plot-1.js |
| digEngineMax | 19043 | 1 | — | 0290-3d-plot-1.js |
| digits | 19045 | 9 | — | 0290-3d-plot-1.js |
| digitsGroupChanged | 19055 | 1 | — | 0290-3d-plot-1.js |
| digSpecPic | 19059 | 5 | — | 0290-3d-plot-1.js |
| digRound | 19066 | 29 | — | 0290-3d-plot-1.js |
| digText | 19096 | 8 | — | 0290-3d-plot-1.js |
| digPic | 19105 | 1 | — | 0290-3d-plot-1.js |
| geoKind | 19107 | 1 | — | 0290-3d-plot-1.js |
| csvNum | 19109 | 1 | — | 0290-3d-plot-1.js |
| digitsChanged | 19113 | 8 | — | 0290-3d-plot-1.js |
| digitsGroupRows | 19125 | 79 | — | 0290-3d-plot-1.js |
| points3dData | 19205 | 7 | — | 0290-3d-plot-1.js |
| sliderRedraw3d | 19214 | 15 | — | 0290-3d-plot-1.js |
| frame3d | 19230 | 7 | — | 0290-3d-plot-1.js |
| compute3d | 19237 | 166 | — | 0290-3d-plot-1.js |
| legend3d | 19406 | 22 | — | 0290-3d-plot-1.js |
| joinedSolid | 19433 | 25 | — | 0290-3d-plot-1.js |
| mirroredPairs | 19462 | 18 | — | 0290-3d-plot-1.js |
| meetMirrored | 19483 | 11 | — | 0290-3d-plot-1.js |
| withPairs | 19495 | 10 | — | 0290-3d-plot-1.js |
| solidColors | 19508 | 5 | — | 0290-3d-plot-1.js |
| refineClips | 19521 | 56 | — | 0290-3d-plot-1.js |
| batchOf | 19581 | 1 | — | 0290-3d-plot-1.js |
| rimJobs | 19584 | 12 | — | 0290-3d-plot-1.js |
| specRims | 19613 | 73 | — | 0290-3d-plot-1.js |
| guessRims | 19691 | 25 | — | 0290-3d-plot-1.js |
| refineRims | 19722 | 35 | — | 0290-3d-plot-1.js |
| refineMirrored | 19764 | 38 | — | 0290-3d-plot-1.js |
| keepEqual3d | 19810 | 4 | — | 0290-3d-plot-1.js |
| keepRims3d | 19817 | 6 | — | 0290-3d-plot-1.js |
| rimsKept | 19823 | 9 | — | 0290-3d-plot-1.js |
| setEqual3d | 19832 | 5 | — | 0290-3d-plot-1.js |
| equal3dNow | 19837 | 6 | — | 0290-3d-plot-1.js |
| clearMark3d | 19843 | 1 | — | 0290-3d-plot-1.js |
| zoom3d | 19844 | 1 | — | 0290-3d-plot-1.js |
| requestDraw3d | 19845 | 1 | — | 0290-3d-plot-1.js |
| cssRgb | 19849 | 1 | — | 0290-3d-plot-1.js |
| mixRgb | 19850 | 1 | — | 0290-3d-plot-1.js |
| hslRgb | 19851 | 4 | — | 0290-3d-plot-1.js |
| volumeColor | 19859 | 31 | — | 0300-3d-plot-2.js |
| triBuf | 19911 | 12 | — | 0300-3d-plot-2.js |
| lampMap | 19935 | 50 | — | 0300-3d-plot-2.js |
| lampLit | 19992 | 28 | — | 0300-3d-plot-2.js |
| boxBlur | 20022 | 16 | — | 0300-3d-plot-2.js |
| floorShadow | 20053 | 23 | — | 0300-3d-plot-2.js |
| lampInBox | 20077 | 4 | — | 0300-3d-plot-2.js |
| floorLayer | 20084 | 54 | — | 0300-3d-plot-2.js |
| smoothStep | 20139 | 1 | — | 0300-3d-plot-2.js |
| surfacePaint | 20146 | 177 | — | 0300-3d-plot-2.js |
| matLook | 20357 | 9 | — | 0300-3d-plot-2.js |
| gl3dGroups | 20376 | 41 | — | 0300-3d-plot-2.js |
| gl3dWanted | 20419 | 1 | — | 0300-3d-plot-2.js |
| devFlag | 20422 | 1 | — | 0300-3d-plot-2.js |
| gl3dReady | 20423 | 1 | — | 0300-3d-plot-2.js |
| gl3dHide | 20425 | 1 | — | 0300-3d-plot-2.js |
| techBadgeText | 20429 | 6 | — | 0300-3d-plot-2.js |
| techBadge3d | 20435 | 14 | — | 0300-3d-plot-2.js |
| gl3dInit | 20550 | 47 | — | 0300-3d-plot-2.js |
| gl3dPeelTargets | 20598 | 11 | — | 0300-3d-plot-2.js |
| gl3dPaint | 20618 | 133 | — | 0300-3d-plot-2.js |
| parabolaSlope | 20753 | 9 | — | 0300-3d-plot-2.js |
| gridNormals | 20766 | 41 | — | 0300-3d-plot-2.js |
| rimModel | 20823 | 101 | — | 0300-3d-plot-2.js |
| liquidMesh | 20944 | 161 | — | 0300-3d-plot-2.js |
| rasterTri | 21109 | 34 | — | 0300-3d-plot-2.js |
| liquidPaint | 21152 | 195 | EXPT | 0310-3d-plot-3.js |
| startGrow | 21352 | 21 | — | 0310-3d-plot-3.js |
| showAngle3d | 21373 | 1 | — | 0310-3d-plot-3.js |
| setAngle3d | 21375 | 8 | — | 0310-3d-plot-3.js |
| shadowCrossFade | 21386 | 13 | — | 0310-3d-plot-3.js |
| turnShadow | 21405 | 16 | — | 0310-3d-plot-3.js |
| newMesh | 21436 | 1 | — | 0310-3d-plot-3.js |
| pp | 21438 | 1 | — | 0310-3d-plot-3.js |
| lineSeg | 21441 | 5 | — | 0310-3d-plot-3.js |
| curveSeg | 21448 | 8 | — | 0310-3d-plot-3.js |
| arcSeg | 21458 | 5 | — | 0310-3d-plot-3.js |
| earClip | 21465 | 32 | — | 0310-3d-plot-3.js |
| revolve | 21503 | 39 | — | 0310-3d-plot-3.js |
| profileOutline | 21543 | 7 | — | 0310-3d-plot-3.js |
| scaleMesh | 21551 | 5 | — | 0310-3d-plot-3.js |
| extrude | 21558 | 30 | — | 0310-3d-plot-3.js |
| rgbCss | 21588 | 1 | — | 0310-3d-plot-3.js |
| modelColors | 21590 | 5 | — | 0310-3d-plot-3.js |
| headPts | 21597 | 5 | — | 0310-3d-plot-3.js |
| pfSimplify | 21614 | 14 | — | 0310-3d-plot-3.js |
| profileModel | 21628 | 67 | — | 0310-3d-plot-3.js |
| shapeModel | 21703 | 110 | — | 0310-3d-plot-3.js |
| tankModel | 21818 | 69 | — | 0310-3d-plot-3.js |
| standingLiquid | 21888 | 26 | — | 0310-3d-plot-3.js |
| lyingLiquid | 21917 | 50 | — | 0310-3d-plot-3.js |
| meshToTris | 21970 | 20 | — | 0310-3d-plot-3.js |
| glassPaint | 21995 | 58 | — | 0310-3d-plot-3.js |
| seamPath | 22054 | 9 | — | 0310-3d-plot-3.js |
| modelOverlay | 22066 | 251 | — | 0310-3d-plot-3.js |
| modelData | 22318 | 4 | — | 0310-3d-plot-3.js |
| draw3d | 22322 | 782 | — | 0320-3d-plot-4.js |
| buildMeasure3d | 23105 | 13 | — | 0320-3d-plot-4.js |
| measTap3d | 23118 | 21 | — | 0320-3d-plot-4.js |
| pick3d | 23139 | 25 | — | 0320-3d-plot-4.js |
| setup3dGestures | 23170 | 102 | — | 0320-3d-plot-4.js |

### shapes: area, length, volume

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| HEAD_TYPES | 23390 | 1 | — | 0330-shapes-area-length-volume.js |
| HEAD_MORE | 23391 | 1 | — | 0330-shapes-area-length-volume.js |
| headGeo | 23393 | 8 | — | 0330-shapes-area-length-volume.js |
| glPiece | 23402 | 1 | — | 0330-shapes-area-length-volume.js |
| glSum | 23403 | 1 | — | 0330-shapes-area-length-volume.js |
| circleSeg | 23405 | 1 | — | 0330-shapes-area-length-volume.js |
| headVolume | 23408 | 1 | — | 0330-shapes-area-length-volume.js |
| headStanding | 23409 | 6 | — | 0330-shapes-area-length-volume.js |
| headLying | 23415 | 10 | — | 0330-shapes-area-length-volume.js |
| headTank | 23426 | 1 | — | 0330-shapes-area-length-volume.js |
| headTankV | 23427 | 13 | — | 0330-shapes-area-length-volume.js |
| headTankTop | 23440 | 1 | — | 0330-shapes-area-length-volume.js |
| headSizes | 23473 | 12 | — | 0330-shapes-area-length-volume.js |
| headRow | 23485 | 19 | — | 0330-shapes-area-length-volume.js |
| tankHeadPic | 23505 | 19 | — | 0330-shapes-area-length-volume.js |
| tankPic | 23528 | 22 | — | 0330-shapes-area-length-volume.js |
| gaussLegendre | 23552 | 17 | — | 0330-shapes-area-length-volume.js |
| ellipsoidAreaNum | 23573 | 13 | — | 0330-shapes-area-length-volume.js |
| ellipsoidArea | 23588 | 13 | — | 0330-shapes-area-length-volume.js |
| tankTop | 23608 | 1 | — | 0330-shapes-area-length-volume.js |
| geoValue | 23633 | 7 | — | 0330-shapes-area-length-volume.js |
| geoSizeProblem | 23643 | 22 | — | 0330-shapes-area-length-volume.js |
| geoProblem | 23666 | 26 | — | 0330-shapes-area-length-volume.js |
| openShapes | 23695 | 514 | — | 0330-shapes-area-length-volume.js |

### solid from a profile (1.12.0, D2; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| PF_EX | 24219 | 5 | — | 0340-solid-from-a-profile.js |
| PF_ROWS200 | 24225 | 1 | — | 0340-solid-from-a-profile.js |
| pfPoints | 24227 | 18 | — | 0340-solid-from-a-profile.js |
| pfShape | 24246 | 57 | — | 0340-solid-from-a-profile.js |
| pfExact | 24304 | 2 | — | 0340-solid-from-a-profile.js |
| pfSurfaceExact | 24308 | 5 | — | 0340-solid-from-a-profile.js |
| pfDensityText | 24314 | 7 | — | 0340-solid-from-a-profile.js |
| pfDensity | 24322 | 12 | — | 0340-solid-from-a-profile.js |
| openProfileTool | 24334 | 195 | — | 0340-solid-from-a-profile.js |

### sharing the graphs (1.12.0, D4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| shareApi | 24536 | 1 | — | 0350-sharing-the-graphs.js |
| legendWords | 24539 | 1 | — | 0350-sharing-the-graphs.js |
| shareMark | 24542 | 1 | — | 0350-sharing-the-graphs.js |
| shareFull | 24543 | 1 | — | 0350-sharing-the-graphs.js |
| graphPng | 24544 | 25 | — | 0350-sharing-the-graphs.js |
| drawMark | 24570 | 5 | — | 0350-sharing-the-graphs.js |
| wrapText | 24577 | 12 | — | 0350-sharing-the-graphs.js |
| cardCanvas | 24589 | 8 | — | 0350-sharing-the-graphs.js |
| answerPng | 24598 | 19 | — | 0350-sharing-the-graphs.js |
| tablePng | 24618 | 22 | — | 0350-sharing-the-graphs.js |
| shareData | 24641 | 6 | — | 0350-sharing-the-graphs.js |
| shareGraph2d | 24647 | 4 | — | 0350-sharing-the-graphs.js |
| shareGraph3d | 24651 | 16 | sheetResolve | 0350-sharing-the-graphs.js |
| gif3d | 24670 | 35 | — | 0350-sharing-the-graphs.js |
| gifEncode | 24708 | 43 | — | 0350-sharing-the-graphs.js |
| gifLzw | 24752 | 18 | — | 0350-sharing-the-graphs.js |

### STL for 3D printers (1.12.0, D3; QCalc Pro)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| stlShow | 24786 | 1 | — | 0360-stl-for-3d-printers.js |
| meshNew | 24788 | 1 | — | 0360-stl-for-3d-printers.js |
| meshPt | 24789 | 6 | — | 0360-stl-for-3d-printers.js |
| meshTri | 24795 | 1 | — | 0360-stl-for-3d-printers.js |
| meshRevolve | 24797 | 10 | — | 0360-stl-for-3d-printers.js |
| meshLoft | 24809 | 12 | — | 0360-stl-for-3d-printers.js |
| meshDone | 24822 | 12 | — | 0360-stl-for-3d-printers.js |
| meshVolume | 24834 | 9 | — | 0360-stl-for-3d-printers.js |
| meshCheck | 24845 | 18 | — | 0360-stl-for-3d-printers.js |
| stlText | 24864 | 12 | — | 0360-stl-for-3d-printers.js |
| polySimplify | 24877 | 20 | — | 0360-stl-for-3d-printers.js |
| stlSamples | 24899 | 5 | — | 0360-stl-for-3d-printers.js |
| stlAt | 24906 | 11 | — | 0360-stl-for-3d-printers.js |
| stlGrid | 24918 | 1 | — | 0360-stl-for-3d-printers.js |
| stlMeridians | 24923 | 44 | — | 0360-stl-for-3d-printers.js |
| stlSections | 24968 | 25 | — | 0360-stl-for-3d-printers.js |
| stlProfilePoly | 24996 | 13 | — | 0360-stl-for-3d-printers.js |
| stlBuild | 25011 | 35 | — | 0360-stl-for-3d-printers.js |
| openStlSheet | 25048 | 55 | savingWhat, sheetResolve | 0360-stl-for-3d-printers.js |

### volume from measured values (1.11.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSections | 25116 | 210 | — | 0370-volume-from-measured-values.js |
| showSphere | 25327 | 8 | — | 0370-volume-from-measured-values.js |

### user definitions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| userDefs | 25352 | 14 | — | 0380-user-definitions.js |
| noteNames | 25367 | 10 | — | 0380-user-definitions.js |
| defineAgain | 25383 | 26 | — | 0380-user-definitions.js |
| renameDef | 25413 | 9 | — | 0380-user-definitions.js |
| deletedNotSaved | 25422 | 1 | — | 0380-user-definitions.js |
| openDefs | 25423 | 146 | — | 0380-user-definitions.js |
| updateVarsBtn | 25570 | 7 | — | 0380-user-definitions.js |
| invalidateCatalogs | 25578 | 16 | sugData, sugLoading | 0380-user-definitions.js |

### exchange rates

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fmtTime | 25597 | 9 | — | 0390-exchange-rates.js |
| openRates | 25606 | 27 | ratesTime | 0390-exchange-rates.js |

### history: search, selection (1.12.0)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| histFiltered | 25640 | 1 | — | 0400-history-search-selection.js |
| foundLines | 25650 | 1 | — | 0400-history-search-selection.js |
| selectFound | 25651 | 5 | — | 0400-history-search-selection.js |
| openHistSearch | 25660 | 11 | histQuery | 0400-history-search-selection.js |
| closeHistSearch | 25671 | 10 | histQuery | 0400-history-search-selection.js |
| filterHistory | 25681 | 25 | — | 0400-history-search-selection.js |
| openHistSelect | 25725 | 20 | histSel, selLast | 0400-history-search-selection.js |
| closeHistSelect | 25745 | 11 | histSel | 0400-history-search-selection.js |
| toggleSelected | 25756 | 10 | selLast | 0400-history-search-selection.js |
| selectRange | 25769 | 11 | selLast | 0400-history-search-selection.js |
| selKindOf | 25782 | 1 | — | 0400-history-search-selection.js |
| updateSelected | 25783 | 28 | — | 0400-history-search-selection.js |
| selKey | 25816 | 1 | — | 0400-history-search-selection.js |
| selJudge | 25817 | 23 | — | 0400-history-search-selection.js |
| selUnitsWhy | 25841 | 18 | — | 0400-history-search-selection.js |
| lineDecimal | 25866 | 5 | — | 0400-history-search-selection.js |
| answerNumber | 25874 | 24 | — | 0400-history-search-selection.js |
| valueNumber | 25902 | 6 | — | 0400-history-search-selection.js |
| numbersOf | 25910 | 12 | — | 0400-history-search-selection.js |
| selMore | 25922 | 72 | — | 0400-history-search-selection.js |
| numbersTo | 25995 | 5 | — | 0400-history-search-selection.js |
| copySelected | 26000 | 6 | — | 0400-history-search-selection.js |
| sheetNumber | 26012 | 1 | — | 0400-history-search-selection.js |
| tableAnswer | 26013 | 13 | — | 0400-history-search-selection.js |
| tableExpr | 26029 | 9 | — | 0400-history-search-selection.js |
| copySelectedTable | 26038 | 24 | — | 0400-history-search-selection.js |
| promptSheet | 26063 | 19 | sheetResolve | 0400-history-search-selection.js |

### memory keys

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| buildMemRow | 26088 | 12 | — | 0410-memory-keys.js |
| showMemory | 26100 | 6 | — | 0410-memory-keys.js |
| memOp | 26112 | 17 | memory | 0410-memory-keys.js |
| memRecall | 26129 | 3 | — | 0410-memory-keys.js |
| memAdd | 26132 | 14 | memory | 0410-memory-keys.js |

### what is new

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| NEWS | 26182 | 13 | — | 0420-what-is-new.js |
| NEWS_21 | 26199 | 9 | — | 0420-what-is-new.js |
| newsOlder | 26209 | 5 | — | 0420-what-is-new.js |
| tryTextbook | 26215 | 5 | — | 0420-what-is-new.js |
| closeNews | 26222 | 1 | newsCard | 0420-what-is-new.js |
| showNews | 26223 | 30 | newsCard, newsShown | 0420-what-is-new.js |

### display digits per screen (feature/screen-digits)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| DIGIT_SCREENS | 26268 | 19 | — | 0430-display-digits-per-screen.js |
| inGroup | 26291 | 1 | — | 0430-display-digits-per-screen.js |
| digitScreen | 26292 | 1 | — | 0430-display-digits-per-screen.js |
| digitsChosen | 26295 | 10 | — | 0430-display-digits-per-screen.js |
| digitsIsChanged | 26306 | 1 | — | 0430-display-digits-per-screen.js |
| digitsMax | 26308 | 4 | — | 0430-display-digits-per-screen.js |
| regionCurrency | 26337 | 9 | — | 0430-display-digits-per-screen.js |
| currencyDecimals | 26347 | 4 | — | 0430-display-digits-per-screen.js |
| MONEY | 26352 | 1 | moneyCur | 0430-display-digits-per-screen.js |
| roundDigits | 26361 | 48 | — | 0430-display-digits-per-screen.js |
| jsDigits | 26411 | 1 | — | 0430-display-digits-per-screen.js |
| groupedNum | 26413 | 12 | — | 0430-display-digits-per-screen.js |
| digitsRule | 26429 | 6 | — | 0430-display-digits-per-screen.js |
| digitsMark | 26438 | 1 | digitsSeen | 0430-display-digits-per-screen.js |
| fmtDigits | 26447 | 10 | — | 0430-display-digits-per-screen.js |
| fmtDigitsDec | 26465 | 21 | — | 0430-display-digits-per-screen.js |
| decSmall | 26487 | 12 | — | 0430-display-digits-per-screen.js |
| shownBeforeValue | 26505 | 7 | — | 0430-display-digits-per-screen.js |
| shownBefore | 26514 | 15 | — | 0430-display-digits-per-screen.js |
| seenExact | 26531 | 1 | — | 0430-display-digits-per-screen.js |
| rowDigits | 26534 | 1 | — | 0430-display-digits-per-screen.js |
| decimalsOf | 26540 | 5 | — | 0430-display-digits-per-screen.js |
| digitsPrecision | 26549 | 9 | — | 0430-display-digits-per-screen.js |
| shownRule | 26559 | 5 | — | 0430-display-digits-per-screen.js |
| digitsText | 26570 | 21 | — | 0430-display-digits-per-screen.js |
| digitsAuto | 26593 | 21 | — | 0430-display-digits-per-screen.js |
| digitsDesc | 26614 | 1 | — | 0430-display-digits-per-screen.js |
| digitsNow | 26615 | 13 | — | 0430-display-digits-per-screen.js |
| digitsClearAll | 26629 | 4 | — | 0430-display-digits-per-screen.js |
| screenDigitsChanged | 26635 | 5 | — | 0430-display-digits-per-screen.js |
| digitsButton | 26641 | 11 | — | 0430-display-digits-per-screen.js |
| digitsSheet | 26656 | 93 | sheetResolve | 0430-display-digits-per-screen.js |

### everyday calculations (1.12.0, C1)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rowExact | 26760 | 7 | — | 0440-everyday-calculations.js |
| fmtNum | 26767 | 8 | — | 0440-everyday-calculations.js |
| boxAmount | 26795 | 4 | — | 0440-everyday-calculations.js |
| readBox | 26801 | 4 | — | 0440-everyday-calculations.js |
| boxExpr | 26810 | 4 | — | 0440-everyday-calculations.js |
| boxDec | 26817 | 4 | — | 0440-everyday-calculations.js |
| decOf | 26826 | 3 | — | 0440-everyday-calculations.js |
| decShown | 26831 | 1 | — | 0440-everyday-calculations.js |
| nfKey | 26836 | 1 | — | 0440-everyday-calculations.js |
| nfOf | 26837 | 1 | — | 0440-everyday-calculations.js |
| swapNumFmt | 26838 | 7 | — | 0440-everyday-calculations.js |
| numBox | 26847 | 1 | — | 0440-everyday-calculations.js |
| boxReading | 26852 | 10 | — | 0440-everyday-calculations.js |
| plainNum | 26863 | 1 | — | 0440-everyday-calculations.js |
| convertBox | 26870 | 23 | — | 0440-everyday-calculations.js |
| boxLines | 26894 | 1 | — | 0440-everyday-calculations.js |
| heldBox | 26897 | 12 | — | 0440-everyday-calculations.js |
| toolSaved | 26914 | 18 | — | 0440-everyday-calculations.js |
| approxExpr | 26945 | 1 | — | 0440-everyday-calculations.js |
| fmtMoney | 26952 | 1 | — | 0440-everyday-calculations.js |
| coreMoney | 26955 | 1 | — | 0440-everyday-calculations.js |
| settingsNow | 26958 | 1 | — | 0440-everyday-calculations.js |
| moneyStepText | 26962 | 1 | — | 0440-everyday-calculations.js |
| numFmtTools | 26973 | 19 | — | 0440-everyday-calculations.js |
| simpleTool | 26992 | 213 | — | 0440-everyday-calculations.js |
| showTable | 27207 | 15 | — | 0440-everyday-calculations.js |
| csvCell | 27225 | 1 | — | 0440-everyday-calculations.js |
| csvText | 27227 | 3 | — | 0440-everyday-calculations.js |
| csvRead | 27235 | 3 | — | 0440-everyday-calculations.js |
| csvKeys | 27238 | 1 | — | 0440-everyday-calculations.js |
| csvAt | 27247 | 5 | — | 0440-everyday-calculations.js |
| tableCsvChecked | 27254 | 7 | — | 0440-everyday-calculations.js |
| saveTableCsv | 27261 | 19 | savingWhat | 0440-everyday-calculations.js |
| ROUNDING | 27289 | 1 | — | 0440-everyday-calculations.js |
| unitWord | 27290 | 1 | — | 0440-everyday-calculations.js |
| unitButtons | 27294 | 9 | — | 0440-everyday-calculations.js |
| addUnit | 27306 | 12 | — | 0440-everyday-calculations.js |
| openPriceTool | 27320 | 61 | — | 0440-everyday-calculations.js |
| openPercentTool | 27382 | 29 | — | 0440-everyday-calculations.js |
| openUnitPriceTool | 27415 | 81 | — | 0440-everyday-calculations.js |
| splitExact | 27504 | 13 | — | 0440-everyday-calculations.js |
| openSplitTool | 27517 | 32 | — | 0440-everyday-calculations.js |
| openLoanTool | 27550 | 60 | — | 0440-everyday-calculations.js |
| yearLabel | 27613 | 1 | — | 0440-everyday-calculations.js |
| openSavingsTool | 27615 | 30 | — | 0440-everyday-calculations.js |
| investLine | 27651 | 4 | — | 0445-everyday-calculations-2.js |
| priceAuto | 27658 | 1 | — | 0445-everyday-calculations-2.js |
| money | 27660 | 1 | — | 0445-everyday-calculations-2.js |
| signed | 27661 | 1 | — | 0445-everyday-calculations-2.js |
| moneyD | 27663 | 1 | — | 0445-everyday-calculations-2.js |
| signedD | 27663 | 1 | — | 0445-everyday-calculations-2.js |
| shares | 27664 | 1 | — | 0445-everyday-calculations-2.js |
| sharesD | 27666 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyE | 27668 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoney | 27669 | 1 | — | 0445-everyday-calculations-2.js |
| decExpr | 27672 | 1 | — | 0445-everyday-calculations-2.js |
| decAbs | 27676 | 1 | — | 0445-everyday-calculations-2.js |
| decPct | 27676 | 1 | — | 0445-everyday-calculations-2.js |
| decFrac | 27678 | 1 | — | 0445-everyday-calculations-2.js |
| floorMoneyDec | 27679 | 1 | — | 0445-everyday-calculations-2.js |
| floorDivDec | 27680 | 1 | — | 0445-everyday-calculations-2.js |
| signedDecE | 27682 | 1 | — | 0445-everyday-calculations-2.js |
| feeOf | 27684 | 9 | — | 0445-everyday-calculations-2.js |
| countExact | 27697 | 6 | — | 0445-everyday-calculations-2.js |
| shareCount | 27703 | 1 | — | 0445-everyday-calculations-2.js |
| countRatio | 27706 | 1 | — | 0445-everyday-calculations-2.js |
| countMsg | 27707 | 1 | — | 0445-everyday-calculations-2.js |
| openPnlTool | 27711 | 59 | — | 0445-everyday-calculations-2.js |
| buyLine | 27772 | 10 | — | 0445-everyday-calculations-2.js |
| buyLines | 27782 | 9 | — | 0445-everyday-calculations-2.js |
| openAvgCostTool | 27792 | 97 | — | 0445-everyday-calculations-2.js |
| openMarginTool | 27895 | 73 | — | 0445-everyday-calculations-2.js |
| openPosSizeTool | 27970 | 48 | — | 0445-everyday-calculations-2.js |
| openYieldTool | 28020 | 72 | — | 0445-everyday-calculations-2.js |
| openCarryTool | 28093 | 36 | — | 0445-everyday-calculations-2.js |
| fxRate | 28133 | 4 | — | 0445-everyday-calculations-2.js |
| fxRateText | 28138 | 6 | — | 0445-everyday-calculations-2.js |
| openFxStockTool | 28144 | 54 | — | 0445-everyday-calculations-2.js |
| eraOf | 28202 | 4 | — | 0445-everyday-calculations-2.js |
| isToday | 28209 | 1 | — | 0445-everyday-calculations-2.js |
| parseDate | 28211 | 20 | — | 0445-everyday-calculations-2.js |
| dayNum | 28231 | 1 | — | 0445-everyday-calculations-2.js |
| fromDay | 28232 | 1 | — | 0445-everyday-calculations-2.js |
| WEEK | 28233 | 1 | — | 0445-everyday-calculations-2.js |
| dateText | 28235 | 1 | — | 0445-everyday-calculations-2.js |
| dateIn | 28238 | 1 | — | 0445-everyday-calculations-2.js |
| openDateTool | 28239 | 45 | — | 0445-everyday-calculations-2.js |
| parseHM | 28285 | 15 | — | 0445-everyday-calculations-2.js |
| hmText | 28300 | 1 | — | 0445-everyday-calculations-2.js |
| ampm12 | 28304 | 5 | — | 0445-everyday-calculations-2.js |
| ampm12Ask | 28310 | 6 | — | 0445-everyday-calculations-2.js |
| openTimeTool | 28316 | 38 | — | 0445-everyday-calculations-2.js |

### conversion (1.12.0, C2)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| fuelTo | 28362 | 1 | — | 0450-conversion.js |
| fuelFrom | 28363 | 1 | — | 0450-conversion.js |
| CONV_KINDS | 28366 | 6 | — | 0450-conversion.js |

### statistics (1.12.0, C4)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| statTableOk | 28385 | 2 | — | 0460-statistics-1.js |
| STAT_EX | 28387 | 5 | — | 0460-statistics-1.js |
| statNum | 28393 | 12 | — | 0460-statistics-1.js |
| statNumAll | 28408 | 5 | — | 0460-statistics-1.js |
| statVal | 28417 | 4 | — | 0460-statistics-1.js |
| statPlain | 28429 | 3 | — | 0460-statistics-1.js |
| statTextTo | 28440 | 10 | — | 0460-statistics-1.js |
| statsTextsTo | 28452 | 10 | — | 0460-statistics-1.js |
| statsAmbiguous | 28464 | 10 | — | 0460-statistics-1.js |
| statCsvRows | 28477 | 3 | — | 0460-statistics-1.js |
| statCsvKeys | 28484 | 4 | — | 0460-statistics-1.js |
| statMedian | 28494 | 1 | — | 0460-statistics-1.js |
| statSum | 28498 | 5 | — | 0460-statistics-1.js |
| statOne | 28504 | 17 | — | 0460-statistics-1.js |
| allSame | 28524 | 1 | — | 0460-statistics-1.js |
| statLine | 28527 | 17 | — | 0460-statistics-1.js |
| statR2 | 28546 | 10 | — | 0460-statistics-1.js |
| statModels | 28557 | 104 | — | 0460-statistics-1.js |
| NOTE_EX | 28676 | 5 | — | 0460-statistics-1.js |
| noteExpand | 28686 | 14 | — | 0460-statistics-1.js |
| slipKey | 28728 | 1 | — | 0460-statistics-1.js |
| notePasteRead | 28730 | 155 | — | 0460-statistics-1.js |
| importDecode | 28900 | 16 | — | 0460-statistics-1.js |
| importCsvRows | 28917 | 18 | — | 0460-statistics-1.js |
| noteOwnTable | 28938 | 7 | — | 0460-statistics-1.js |
| importParse | 28946 | 33 | — | 0460-statistics-1.js |
| importFailText | 28979 | 9 | — | 0460-statistics-1.js |
| messageSheet | 28990 | 12 | sheetResolve | 0460-statistics-1.js |
| importArrived | 29005 | 73 | statImport | 0460-statistics-1.js |
| openImportFile | 29080 | 17 | importPicker | 0460-statistics-1.js |
| noteRenumber | 29104 | 1 | — | 0460-statistics-1.js |
| NOTE_TABLE_EX | 29110 | 2 | — | 0460-statistics-1.js |
| noteWord | 29113 | 1 | — | 0460-statistics-1.js |
| noteUses | 29115 | 9 | — | 0460-statistics-1.js |
| openNotesTool | 29129 | 658 | savingWhat, statImport | 0460-statistics-1.js |
| statLgamma | 29792 | 9 | — | 0460-statistics-1.js |
| DISTS | 29802 | 7 | — | 0460-statistics-1.js |
| distCheck | 29811 | 7 | — | 0460-statistics-1.js |
| distPdf | 29819 | 14 | — | 0460-statistics-1.js |
| distMoments | 29854 | 7 | — | 0470-statistics-2.js |
| distRange | 29861 | 8 | — | 0470-statistics-2.js |
| distExpr | 29875 | 9 | — | 0470-statistics-2.js |
| distDiscreteQuantile | 29892 | 41 | — | 0470-statistics-2.js |
| binomExactAtLeast | 29935 | 27 | — | 0470-statistics-2.js |
| chartCanvas | 29963 | 15 | — | 0470-statistics-2.js |
| niceTicks | 29979 | 8 | — | 0470-statistics-2.js |
| tickNum | 29987 | 1 | — | 0470-statistics-2.js |
| binStep | 29991 | 10 | — | 0470-statistics-2.js |
| statPoly | 30002 | 20 | — | 0470-statistics-2.js |
| STAT_CURVE_SHORT | 30023 | 1 | — | 0470-statistics-2.js |
| fitLocked | 30025 | 1 | — | 0470-statistics-2.js |
| statsNow | 30031 | 1 | — | 0470-statistics-2.js |
| statsWith | 30038 | 7 | — | 0470-statistics-2.js |
| statOneDec | 30050 | 20 | — | 0470-statistics-2.js |
| statSqrt | 30073 | 14 | — | 0470-statistics-2.js |
| openStatsTool | 30087 | 737 | sheetResolve, statImport, statsFmtTo | 0470-statistics-2.js |
| openConverter | 30824 | 159 | — | 0470-statistics-2.js |

### tools

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| toolNorm | 31189 | 1 | — | 0480-tools-1.js |
| toolMatches | 31190 | 6 | — | 0480-tools-1.js |
| toolTexts | 31201 | 13 | toolTextsLoading | 0480-tools-1.js |
| loadIT | 31214 | 1 | — | 0480-tools-1.js |
| loadIT0 | 31223 | 4 | — | 0480-tools-1.js |
| toolMoment | 31232 | 1 | — | 0480-tools-1.js |
| toolCopy | 31233 | 1 | — | 0480-tools-1.js |
| toolKeep | 31234 | 1 | — | 0480-tools-1.js |
| toolMemo | 31236 | 1 | — | 0480-tools-1.js |
| toolMemoTable | 31237 | 1 | — | 0480-tools-1.js |
| itApi | 31238 | 8 | — | 0480-tools-1.js |
| loadCAD | 31247 | 1 | — | 0480-tools-1.js |
| loadCAD0 | 31253 | 4 | — | 0480-tools-1.js |
| cadApi | 31257 | 12 | — | 0480-tools-1.js |
| openCAD | 31269 | 4 | — | 0480-tools-1.js |
| pickCad | 31275 | 20 | cadPicker | 0480-tools-1.js |
| cadTool | 31300 | 8 | — | 0480-tools-1.js |
| cadArrived | 31308 | 26 | — | 0480-tools-1.js |
| loadAR | 31335 | 1 | — | 0480-tools-1.js |
| loadAR0 | 31338 | 4 | — | 0480-tools-1.js |
| arApi | 31344 | 7 | arDrawnLast | 0480-tools-1.js |
| openAR | 31351 | 3 | — | 0480-tools-1.js |
| loadTech | 31357 | 4 | — | 0480-tools-1.js |
| jsonOf | 31361 | 1 | — | 0480-tools-1.js |
| techApi | 31362 | 23 | — | 0480-tools-1.js |
| openTech | 31385 | 3 | — | 0480-tools-1.js |
| addToolLine | 31390 | 13 | histPinned | 0480-tools-1.js |
| openToolLine | 31403 | 1 | — | 0480-tools-1.js |
| itKindOf | 31408 | 15 | — | 0480-tools-1.js |
| itWork | 31423 | 4 | — | 0480-tools-1.js |
| itPreview | 31428 | 8 | — | 0480-tools-1.js |
| itCommit | 31437 | 8 | — | 0480-tools-1.js |
| updateItBand | 31448 | 16 | itBand, itBandKind | 0480-tools-1.js |
| openIT | 31464 | 3 | — | 0480-tools-1.js |
| useTool | 31467 | 11 | — | 0480-tools-1.js |
| toolRow | 31478 | 5 | — | 0480-tools-1.js |
| openTools | 31483 | 34 | — | 0480-tools-1.js |
| PH_CATS | 31526 | 2 | — | 0480-tools-1.js |
| PV | 31529 | 23 | — | 0480-tools-1.js |
| PHYS | 31554 | 144 | — | 0480-tools-1.js |
| sigDigits | 31699 | 8 | — | 0480-tools-1.js |
| sigRound | 31709 | 13 | — | 0480-tools-1.js |
| unitShow | 31723 | 1 | — | 0480-tools-1.js |
| supNum | 31724 | 1 | — | 0480-tools-1.js |
| unitDim | 31727 | 8 | — | 0480-tools-1.js |
| physValue | 31737 | 11 | — | 0480-tools-1.js |
| physParse | 31749 | 6 | — | 0480-tools-1.js |
| physSolve | 31756 | 40 | — | 0480-tools-1.js |
| openPhysicsTool | 31796 | 191 | — | 0480-tools-1.js |
| PR_UNITS | 31995 | 1 | — | 0480-tools-1.js |
| PR_LEVELS | 31996 | 1 | — | 0480-tools-1.js |
| prRng | 31999 | 5 | — | 0480-tools-1.js |
| prGcd | 32004 | 1 | — | 0480-tools-1.js |
| prQ | 32005 | 1 | — | 0480-tools-1.js |
| prQtext | 32006 | 1 | — | 0480-tools-1.js |
| prPoly | 32009 | 9 | — | 0480-tools-1.js |
| prMake | 32019 | 75 | — | 0480-tools-1.js |
| prSteps | 32095 | 1 | — | 0480-tools-1.js |
| prAsk | 32096 | 6 | — | 0480-tools-1.js |
| prAnswer | 32103 | 8 | — | 0480-tools-1.js |
| prParts | 32112 | 7 | — | 0480-tools-1.js |
| prJudge | 32120 | 23 | — | 0480-tools-1.js |
| prHint | 32144 | 11 | — | 0480-tools-1.js |
| prRedo | 32155 | 1 | — | 0480-tools-1.js |
| prRedoAdd | 32156 | 1 | — | 0480-tools-1.js |
| prRedoDel | 32157 | 1 | — | 0480-tools-1.js |
| PR_IT_UNITS | 32161 | 2 | — | 0480-tools-1.js |
| prIsIT | 32163 | 1 | — | 0480-tools-1.js |
| prSub | 32164 | 1 | — | 0480-tools-1.js |
| prGroup4 | 32165 | 1 | — | 0480-tools-1.js |
| prMakeIT | 32166 | 76 | — | 0480-tools-1.js |
| prAskIT | 32242 | 26 | — | 0480-tools-1.js |
| prAnswerIT | 32268 | 12 | — | 0480-tools-1.js |
| prJudgeIT | 32280 | 18 | — | 0480-tools-1.js |
| prHintIT | 32299 | 25 | — | 0480-tools-1.js |
| IT_FIELDS | 32327 | 32 | — | 0480-tools-1.js |
| itGoName | 32475 | 6 | — | 0490-tools-2.js |
| itGo | 32481 | 4 | — | 0490-tools-2.js |
| itIndexInto | 32486 | 23 | — | 0490-tools-2.js |
| openITIndex | 32509 | 12 | — | 0490-tools-2.js |
| prPrintPage | 32523 | 13 | — | 0490-tools-2.js |
| prPrint | 32536 | 10 | prLastPrint | 0490-tools-2.js |
| openPracticeTool | 32546 | 107 | — | 0490-tools-2.js |
| LEARN_CARDS | 32656 | 74 | — | 0490-tools-2.js |
| LEARN_LEVELS | 32740 | 1 | — | 0490-tools-2.js |
| cardOf | 32749 | 1 | — | 0490-tools-2.js |
| levelName | 32750 | 1 | — | 0490-tools-2.js |
| openLearn | 32751 | 30 | — | 0490-tools-2.js |
| cardGraph | 32782 | 34 | — | 0490-tools-2.js |
| cardExample | 32819 | 18 | — | 0490-tools-2.js |
| cardSection | 32837 | 1 | — | 0490-tools-2.js |
| symLearned | 32854 | 1 | — | 0490-tools-2.js |
| symDictInto | 32855 | 26 | — | 0490-tools-2.js |
| symExample | 32883 | 5 | — | 0490-tools-2.js |
| symSlider | 32889 | 25 | — | 0490-tools-2.js |
| openSymCard | 32915 | 25 | — | 0490-tools-2.js |
| openSymPractice | 32942 | 33 | — | 0490-tools-2.js |
| openCard | 32976 | 34 | — | 0490-tools-2.js |
| autoArgs | 33011 | 10 | — | 0490-tools-2.js |
| openAutoCard | 33021 | 27 | — | 0490-tools-2.js |
| keyWhere | 33052 | 8 | — | 0490-tools-2.js |
| howShown | 33060 | 1 | — | 0490-tools-2.js |
| howGo | 33061 | 1 | — | 0490-tools-2.js |
| howRow | 33062 | 9 | — | 0490-tools-2.js |
| cardForLine | 33072 | 24 | — | 0490-tools-2.js |
| cardKeys | 33097 | 1 | — | 0490-tools-2.js |
| cardHow | 33102 | 7 | — | 0490-tools-2.js |
| lsE | 33110 | 1 | — | 0490-tools-2.js |
| lsS | 33111 | 1 | — | 0490-tools-2.js |
| lessonFill | 33122 | 10 | — | 0490-tools-2.js |
| prHow | 33133 | 1 | — | 0490-tools-2.js |
| unitSheet | 33136 | 10 | — | 0490-tools-2.js |
| newestLine | 33149 | 1 | — | 0490-tools-2.js |
| openToolId | 33150 | 1 | — | 0490-tools-2.js |
| open3dTry | 33151 | 7 | — | 0490-tools-2.js |
| needLine | 33158 | 1 | — | 0490-tools-2.js |
| APP_CARDS | 33159 | 36 | — | 0490-tools-2.js |
| openAppCard | 33195 | 9 | — | 0490-tools-2.js |
| ownFormulas | 33214 | 4 | — | 0490-tools-2.js |
| openAreaTool | 33219 | 7 | — | 0490-tools-2.js |
| openRevolutionTool | 33227 | 7 | — | 0490-tools-2.js |

### lists

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| listTabs | 33239 | 8 | — | 0500-lists.js |
| openLists | 33247 | 6 | — | 0500-lists.js |
| recalcWithDigits | 33257 | 42 | — | 0500-lists.js |

### result actions

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| beforeNote | 33316 | 2 | — | 0510-result-actions.js |
| copyActs | 33318 | 1 | — | 0510-result-actions.js |
| valueSheet | 33319 | 6 | — | 0510-result-actions.js |
| resultSheet | 33327 | 12 | — | 0510-result-actions.js |
| shownToEngine | 33341 | 7 | — | 0510-result-actions.js |
| keepResult | 33353 | 45 | histPinned | 0510-result-actions.js |

### settings

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| openSettings | 33520 | 202 | S, lastSaved | 0520-settings.js |
| settingsChanged | 33722 | 34 | groupShown, mathShown, page, page2, wrapShown | 0520-settings.js |
| updateChips | 33758 | 10 | — | 0520-settings.js |
| fitBar | 33774 | 8 | — | 0520-settings.js |
| fitEntry | 33792 | 12 | — | 0520-settings.js |
| setPrecisionNow | 33808 | 10 | — | 0520-settings.js |
| precisionSheet | 33819 | 14 | — | 0520-settings.js |
| cycle | 33833 | 7 | — | 0520-settings.js |

### about

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| rateApp | 33859 | 5 | — | 0530-about.js |
| shareApp | 33865 | 6 | — | 0530-about.js |
| sendFeedback | 33873 | 9 | — | 0530-about.js |
| openAbout | 33882 | 51 | — | 0530-about.js |
| loadLicenses | 33934 | 10 | — | 0530-about.js |
| openLicenses | 33944 | 26 | — | 0530-about.js |

### Pro

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| TRY3D_LINE | 33974 | 1 | — | 0540-pro.js |
| proPrompt | 33980 | 36 | sheetResolve | 0540-pro.js |
| termsNotice | 34017 | 5 | — | 0540-pro.js |
| openTerms | 34025 | 1 | — | 0540-pro.js |
| cautionLine | 34031 | 4 | — | 0540-pro.js |
| joinSentences | 34036 | 4 | — | 0540-pro.js |
| PRO_FIXED | 34041 | 7 | — | 0540-pro.js |
| PRO_PHOTO_LANG | 34053 | 1 | — | 0540-pro.js |
| PRO_LINE | 34055 | 24 | — | 0540-pro.js |
| PRO_INFO | 34080 | 32 | — | 0540-pro.js |
| proFeatures | 34116 | 7 | — | 0540-pro.js |
| proIco | 34146 | 6 | — | 0540-pro.js |
| freeFeatures | 34153 | 6 | — | 0540-pro.js |
| openPro | 34159 | 7 | — | 0540-pro.js |
| proStrip | 34170 | 18 | — | 0540-pro.js |
| fillPro | 34188 | 78 | — | 0540-pro.js |
| buyPro | 34266 | 4 | — | 0540-pro.js |
| restorePro | 34270 | 5 | — | 0540-pro.js |
| proChanged | 34276 | 11 | PRO | 0540-pro.js |

### export

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| historyCsv | 34292 | 30 | — | 0550-export.js |
| plainNumber | 34327 | 4 | — | 0550-export.js |
| clearHistImport | 34339 | 4 | histImport | 0550-export.js |
| importHistory | 34343 | 6 | histImport | 0550-export.js |
| csvContext | 34364 | 6 | — | 0550-export.js |
| readContext | 34370 | 13 | — | 0550-export.js |
| mapSnapshot | 34383 | 1 | — | 0550-export.js |
| fitFormOk | 34388 | 1 | — | 0550-export.js |
| histArith | 34394 | 28 | — | 0550-export.js |
| histValueOk | 34422 | 1 | — | 0550-export.js |
| histDec | 34430 | 1 | — | 0550-export.js |
| histKindCell | 34438 | 1 | — | 0550-export.js |
| histValueCell | 34445 | 1 | — | 0550-export.js |
| histSolFits | 34448 | 9 | — | 0550-export.js |
| histValueFits | 34460 | 21 | — | 0550-export.js |
| histToolFromFile | 34485 | 15 | — | 0550-export.js |
| histKeyExpr | 34501 | 1 | — | 0550-export.js |
| histFromComma | 34503 | 7 | — | 0550-export.js |
| histFromFile | 34514 | 6 | — | 0550-export.js |
| histExprFromFile | 34523 | 4 | — | 0550-export.js |
| histMinute | 34529 | 1 | — | 0550-export.js |
| histFileSame | 34542 | 23 | — | 0550-export.js |
| histAnswerKey | 34568 | 6 | — | 0550-export.js |
| histSameLine | 34577 | 2 | — | 0550-export.js |
| renumberRead | 34583 | 14 | histNo | 0550-export.js |
| histTimeFromFile | 34598 | 6 | — | 0550-export.js |
| parseHistoryFile | 34605 | 91 | — | 0550-export.js |
| histCsvKey | 34721 | 1 | — | 0550-export.js |
| readHistoryFile | 34730 | 85 | histPinned | 0550-export.js |
| historyFileText | 34819 | 1 | — | 0550-export.js |
| exportHistory | 34822 | 25 | — | 0550-export.js |

### quick ways into the app (1.12.0, C3)

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| quickApi | 34853 | 5 | — | 0560-quick-ways-into-the.js |
| quickLabels | 34858 | 7 | — | 0560-quick-ways-into-the.js |
| syncWidget | 34866 | 9 | widgetSent | 0560-quick-ways-into-the.js |
| syncQuick | 34876 | 5 | — | 0560-quick-ways-into-the.js |
| quickRow | 34882 | 6 | — | 0560-quick-ways-into-the.js |
| quickMatches | 34891 | 5 | — | 0560-quick-ways-into-the.js |
| openQuickSheet | 34909 | 29 | sheetResolve | 0560-quick-ways-into-the.js |
| quickSteps | 34939 | 22 | sheetResolve | 0560-quick-ways-into-the.js |
| quickAnswer | 34962 | 7 | — | 0560-quick-ways-into-the.js |
| fileSaved | 34969 | 14 | savingWhat | 0560-quick-ways-into-the.js |

### back/pause

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| RESET_PARTS | 35004 | 7 | — | 0570-back-pause.js |
| resetKeys | 35015 | 5 | — | 0570-back-pause.js |
| resetSheet | 35020 | 23 | sheetResolve | 0570-back-pause.js |
| undoKept | 35045 | 12 | — | 0570-back-pause.js |
| undoReady | 35059 | 4 | — | 0570-back-pause.js |
| UNDO_FULL | 35063 | 2 | — | 0570-back-pause.js |
| ENGINE_WAIT | 35065 | 1 | — | 0570-back-pause.js |
| undoAfterFailure | 35068 | 7 | — | 0570-back-pause.js |
| resetAll | 35075 | 29 | histNo | 0570-back-pause.js |
| deleteUserDefs | 35105 | 5 | — | 0570-back-pause.js |
| putBackDefs | 35111 | 10 | — | 0570-back-pause.js |
| resetUndo | 35121 | 20 | — | 0570-back-pause.js |
| BACKUP_PARTS | 35181 | 7 | — | 0570-back-pause.js |
| backupPartOf | 35190 | 4 | — | 0570-back-pause.js |
| plainObj | 35194 | 1 | — | 0570-back-pause.js |
| keptInner | 35196 | 1 | — | 0570-back-pause.js |
| nameOk | 35198 | 1 | — | 0570-back-pause.js |
| textOk | 35199 | 1 | — | 0570-back-pause.js |
| defVarOk | 35200 | 1 | — | 0570-back-pause.js |
| defFuncOk | 35201 | 1 | — | 0570-back-pause.js |
| symIdsOk | 35204 | 2 | — | 0570-back-pause.js |
| backupValue | 35207 | 53 | — | 0570-back-pause.js |
| backupCheck | 35263 | 45 | — | 0570-back-pause.js |
| backupDefsOf | 35312 | 4 | — | 0570-back-pause.js |
| utf8Size | 35337 | 10 | — | 0570-back-pause.js |
| megabytes | 35347 | 1 | — | 0570-back-pause.js |
| groupedInt | 35348 | 1 | — | 0570-back-pause.js |
| backupOver | 35350 | 35 | — | 0570-back-pause.js |
| backupData | 35386 | 23 | — | 0570-back-pause.js |
| backupExport | 35409 | 36 | savingWhat | 0570-back-pause.js |
| backupSaved | 35446 | 12 | — | 0570-back-pause.js |
| backupImportPick | 35460 | 18 | backupPicker | 0570-back-pause.js |
| backupFailText | 35478 | 13 | — | 0570-back-pause.js |
| backupArrived | 35492 | 7 | — | 0570-back-pause.js |
| backupSheet | 35500 | 25 | sheetResolve | 0570-back-pause.js |
| defineAll | 35530 | 12 | — | 0570-back-pause.js |
| backupApply | 35542 | 44 | — | 0570-back-pause.js |
| closeBackupTip | 35590 | 1 | backupTip | 0570-back-pause.js |
| maybeBackupTip | 35591 | 21 | backupTip | 0570-back-pause.js |

### boot

| 関数 | 行 | 長さ | 書く変数 | ファイル |
|---|---|---|---|---|
| SKINS | 35624 | 3 | — | 0580-boot.js |
| activeSkin | 35627 | 1 | — | 0580-boot.js |
| skinFace | 35629 | 6 | — | 0580-boot.js |
| openSettingAt | 35636 | 8 | — | 0580-boot.js |
| openThemes | 35645 | 5 | — | 0580-boot.js |
| closeSkinTip | 35655 | 1 | skinTip | 0580-boot.js |
| maybeSkinTip | 35656 | 21 | skinTip | 0580-boot.js |
| tellBars | 35680 | 8 | barsTold | 0580-boot.js |
| applyKeyHints | 35690 | 7 | — | 0580-boot.js |
| addKeyHint | 35698 | 4 | — | 0580-boot.js |
| syncKeyHints | 35702 | 6 | — | 0580-boot.js |
| fitKeyHints | 35710 | 13 | — | 0580-boot.js |
| applyTheme | 35724 | 23 | appearanceTold, skinShown | 0580-boot.js |
| autoUpdateRates | 35755 | 17 | ratesTime | 0580-boot.js |
| localizeStatic | 35779 | 20 | — | 0580-boot.js |
| chooseLanguage | 35802 | 5 | — | 0580-boot.js |
| langAutoLabel | 35808 | 5 | — | 0580-boot.js |
| langAutoNote | 35813 | 1 | — | 0580-boot.js |
| setLanguage | 35814 | 25 | — | 0580-boot.js |
| boot | 35863 | 28 | — | 0580-boot.js |
| startupMark | 35896 | 8 | — | 0580-boot.js |
| startEngine | 35904 | 41 | commitWaiting, engineError, engineName, engineReady, ratesTime | 0580-boot.js |
